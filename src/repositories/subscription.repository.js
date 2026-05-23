const { Op } = require('sequelize');
const Subscription = require('../models/subscription.model');
const User    = require('../models/user.model');
const Plan    = require('../models/plan.model');
const Payment = require('../models/payment.model');
const Order   = require('../models/order.model');

const INCLUDES = [
  { model: User,    as: 'user',    attributes: ['id', 'mnemonic_id', 'name', 'email', 'mobile', 'role'] },
  { model: Plan,    as: 'plan',    attributes: ['id', 'name', 'description', 'price', 'original_price', 'duration', 'duration_unit', 'features', 'popular'] },
  {
    model: Payment, as: 'payment', required: false, attributes: ['id', 'amount', 'status', 'method'],
    include: [
      { model: Order, as: 'order', attributes: ['id', 'payment_gateway_order_id', 'invoice_id', 'price', 'gst', 'amount', 'quantity', 'plan_duration_unit', 'currency', 'status'] },
    ],
  },
];

class SubscriptionRepository {
  async create(data) { return Subscription.create(data); }
  async findById(id) { return Subscription.findByPk(id, { include: INCLUDES }); }
  async findAll(query = {}) { return Subscription.findAll({ ...query, include: INCLUDES }); }
  async update(id, data) { return Subscription.update(data, { where: { id } }); }
  async delete(id) { return Subscription.destroy({ where: { id } }); }
  async findActiveByUserId(user_id) {
    return Subscription.findOne({
      where: { user_id, status: 'active', end_date: { [Op.gt]: new Date() } },
      order: [['created_at', 'DESC']],
    });
  }
}

module.exports = new SubscriptionRepository();
