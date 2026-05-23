const UserDesign   = require('../models/userDesign.model');
const UserBusiness = require('../models/userBusiness.model');
const Design       = require('../models/design.model');
const Subscription = require('../models/subscription.model');
const FreeTrial    = require('../models/freeTrial.model');

const INCLUDES = [
  { model: UserBusiness, as: 'user_business', attributes: ['id', 'mnemonic_id', 'brand_name', 'email', 'logo', 'city', 'country'] },
  { model: Design,       as: 'design',        attributes: ['id', 'title', 'description', 'file_url', 'visibility'] },
  { model: Subscription, as: 'subscription',  required: false, attributes: ['id', 'status', 'start_date', 'end_date'] },
  { model: FreeTrial,    as: 'free_trial',    required: false, attributes: ['id', 'start_date', 'end_date', 'is_active'] },
];

class UserDesignRepository {
  async create(data) { return UserDesign.create(data); }

  async findAll(where = {}) {
    return UserDesign.findAll({ where: { ...where, is_deleted: false }, include: INCLUDES });
  }

  async findByMnemonicId(mnemonic_id) {
    return UserDesign.findOne({ where: { mnemonic_id, is_deleted: false }, include: INCLUDES });
  }

  async findByUserBusinessId(user_business_id) {
    return UserDesign.findAll({ where: { user_business_id, is_deleted: false }, include: INCLUDES });
  }

  async updateByMnemonicId(mnemonic_id, data) {
    return UserDesign.update(data, { where: { mnemonic_id } });
  }

  async softDeleteByMnemonicId(mnemonic_id) {
    return UserDesign.update({ is_deleted: true }, { where: { mnemonic_id } });
  }
}

module.exports = new UserDesignRepository();
