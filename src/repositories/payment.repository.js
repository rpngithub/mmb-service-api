const Payment = require('../models/payment.model');
const Order   = require('../models/order.model');

const INCLUDES = [
  { model: Order, as: 'order', attributes: ['id', 'user_id', 'plan_id', 'amount', 'status', 'invoice_id'] },
];

class PaymentRepository {
  async create(data) { return Payment.create(data); }
  async findById(id) { return Payment.findByPk(id, { include: INCLUDES }); }
  async findAll(query = {}) { return Payment.findAll({ ...query, include: INCLUDES }); }
  async update(id, data) { return Payment.update(data, { where: { id } }); }
  async delete(id) { return Payment.destroy({ where: { id } }); }
}

module.exports = new PaymentRepository();
