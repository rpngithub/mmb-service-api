const { v4: uuidv4 } = require('uuid');
const path = require('path');
const userDesignRepository = require('../repositories/userDesign.repository');
const designRepository = require('../repositories/design.repository');
const { uploadFile, deleteFile } = require('../utils/s3.util');

class UserDesignService {
  // Creates one Design record + one UserDesign record per uploaded file.
  // Returns array of created userDesign records with their linked design.
  async createFromFiles(files, { user_business_id, subscription_id, free_trial_id, created_by, subscriber_mnemonic_id, description, visibility }) {
    const results = [];
    for (const file of files) {
      const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      const ext = path.extname(file.originalname);
      const key = `designs/${subscriber_mnemonic_id}/${unique}${ext}`;
      await uploadFile(file, key);

      const design = await designRepository.create({
        title: path.parse(file.originalname).name,
        description: description || null,
        file_url: key,
        created_by,
        visibility: visibility || 'private',
      });
      const userDesign = await userDesignRepository.create({
        mnemonic_id: 'UDS' + uuidv4(),
        user_business_id,
        subscription_id,
        free_trial_id,
        design_id: design.id,
      });
      results.push({ ...userDesign.toJSON(), design: design.toJSON() });
    }
    return results;
  }

  async getUserDesigns(filters = {}) {
    const userDesigns = await userDesignRepository.findAll(filters);
    return this._attachDesigns(userDesigns);
  }

  async getUserDesignsByBusiness(user_business_id) {
    const userDesigns = await userDesignRepository.findByUserBusinessId(user_business_id);
    return this._attachDesigns(userDesigns);
  }

  async getUserDesignByMnemonicId(mnemonic_id) {
    const userDesign = await userDesignRepository.findByMnemonicId(mnemonic_id);
    if (!userDesign) return null;
    const design = await designRepository.findById(userDesign.design_id);
    return { ...userDesign.toJSON(), design: design ? design.toJSON() : null };
  }

  async updateDesignMetadata(mnemonic_id, designData) {
    const userDesign = await userDesignRepository.findByMnemonicId(mnemonic_id);
    if (!userDesign) return null;
    await designRepository.update(userDesign.design_id, designData);
    return this.getUserDesignByMnemonicId(mnemonic_id);
  }

  async softDelete(mnemonic_id) {
    const userDesign = await userDesignRepository.findByMnemonicId(mnemonic_id);
    if (!userDesign) return null;
    const design = await designRepository.findById(userDesign.design_id);
    await designRepository.update(userDesign.design_id, { is_deleted: true });
    const result = await userDesignRepository.softDeleteByMnemonicId(mnemonic_id);
    if (design && design.file_url) {
      await deleteFile(design.file_url);
    }
    return result;
  }

  // Batch-fetch designs for a list of userDesign records (avoids N+1)
  async _attachDesigns(userDesigns) {
    if (!userDesigns.length) return [];
    const designIds = [...new Set(userDesigns.map(ud => ud.design_id))];
    const designs = await designRepository.findAll({ where: { id: designIds } });
    const designMap = Object.fromEntries(designs.map(d => [d.id, d.toJSON()]));
    return userDesigns.map(ud => ({ ...ud.toJSON(), design: designMap[ud.design_id] || null }));
  }
}

module.exports = new UserDesignService();
