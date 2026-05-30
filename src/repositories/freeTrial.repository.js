const FreeTrial = require('../models/freeTrial.model');
const User = require('../models/user.model');

const INCLUDES = [
  { model: User, as: 'user', attributes: ['id', 'mnemonic_id', 'name', 'email', 'mobile', 'role'] },
];

class FreeTrialRepository {
  async create(data) { return FreeTrial.create(data); }
  async findById(id) { return FreeTrial.findByPk(id, { include: INCLUDES }); }
  async findAll(query = {}) { return FreeTrial.findAll({ ...query, include: INCLUDES }); }
  async update(id, data) { return FreeTrial.update(data, { where: { id } }); }
  async delete(id) { return FreeTrial.destroy({ where: { id } }); }
  async findByUserId(user_id) { return FreeTrial.findOne({ where: { user_id } }); }
}

module.exports = new FreeTrialRepository();
