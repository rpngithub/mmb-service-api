const path = require('path');
const userAssetsRepository = require('../repositories/userAssets.repository');
const { uploadFile, deleteFile } = require('../utils/s3.util');

class UserAssetsService {
  async createAsset(user_id, file_url) {
    return userAssetsRepository.create({ user_id, file_url });
  }

  async createBulk(user_id, mnemonic_id, files) {
    return Promise.all(files.map(async (file) => {
      const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      const ext = path.extname(file.originalname);
      const key = `assets/${mnemonic_id}/${unique}${ext}`;
      await uploadFile(file, key);
      return userAssetsRepository.create({ user_id, file_url: key });
    }));
  }

  async getAssetsByUserId(user_id) {
    return userAssetsRepository.findByUserId(user_id);
  }

  async deleteAsset(id, user_id) {
    const asset = await userAssetsRepository.findById(id);
    if (!asset) {
      const err = new Error('Asset not found');
      err.status = 404;
      throw err;
    }
    if (asset.user_id !== user_id) {
      const err = new Error('Forbidden');
      err.status = 403;
      throw err;
    }
    await userAssetsRepository.delete(id);
    await deleteFile(asset.file_url);
  }
}

module.exports = new UserAssetsService();
