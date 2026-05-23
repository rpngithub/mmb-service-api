const UserBusiness = require('../models/userBusiness.model');
const User     = require('../models/user.model');
const Business = require('../models/business.model');

const INCLUDES = [
  { model: User,     as: 'user',     attributes: ['id', 'mnemonic_id', 'name', 'email', 'mobile', 'role'] },
  { model: Business, as: 'business', required: false, attributes: ['id', 'mnemonic_id', 'name', 'description'] },
];

class UserBusinessRepository {
  async create(data) { return UserBusiness.create(data); }
  async findById(id) { return UserBusiness.findByPk(id, { include: INCLUDES }); }
  async findAll(query = {}) { return UserBusiness.findAll({ ...query, include: INCLUDES }); }
  async update(id, data) { return UserBusiness.update(data, { where: { id } }); }
  async delete(id) { return UserBusiness.destroy({ where: { id } }); }
  async findByMnemonicId(mnemonic_id) { return UserBusiness.findOne({ where: { mnemonic_id }, include: INCLUDES }); }
  async findByUserId(user_id) { return UserBusiness.findOne({ where: { user_id }, include: INCLUDES }); }
  async updateByMnemonicId(mnemonic_id, data) { return UserBusiness.update(data, { where: { mnemonic_id } }); }
  async deleteByMnemonicId(mnemonic_id) { return UserBusiness.destroy({ where: { mnemonic_id } }); }
}

module.exports = new UserBusinessRepository();
