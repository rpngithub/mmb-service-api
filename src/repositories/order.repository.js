const Order = require('../models/order.model');
const User  = require('../models/user.model');
const Plan  = require('../models/plan.model');

const INCLUDES = [
  { model: User, as: 'user', attributes: ['id', 'mnemonic_id', 'name', 'email', 'mobile', 'role'] },
  { model: Plan, as: 'plan', attributes: ['id', 'name', 'price', 'duration', 'duration_unit'] },
];

class OrderRepository {
  async create(data) { return Order.create(data); }
  async findById(id) { return Order.findByPk(id, { include: INCLUDES }); }
  async findAll(query = {}) { return Order.findAll({ ...query, include: INCLUDES }); }
  async update(id, data) { return Order.update(data, { where: { id } }); }
  async delete(id) { return Order.destroy({ where: { id } }); }
}

module.exports = new OrderRepository();
