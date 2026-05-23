const Design = require('../models/design.model');
const User   = require('../models/user.model');

const INCLUDES = [
  { model: User, as: 'creator', attributes: ['id', 'mnemonic_id', 'name', 'email'] },
];

class DesignRepository {
  async create(data) { return Design.create(data); }
  async findById(id) { return Design.findByPk(id, { include: INCLUDES }); }
  async findAll(query = {}) { return Design.findAll({ ...query, include: INCLUDES }); }
  async update(id, data) { return Design.update(data, { where: { id } }); }
  async delete(id) { return Design.destroy({ where: { id } }); }
}

module.exports = new DesignRepository();
