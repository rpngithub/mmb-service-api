const User         = require('./user.model');
const Plan         = require('./plan.model');
const Business     = require('./business.model');
const Order        = require('./order.model');
const Payment      = require('./payment.model');
const Subscription = require('./subscription.model');
const FreeTrial    = require('./freeTrial.model');
const UserBusiness = require('./userBusiness.model');
const Design       = require('./design.model');
const UserDesign   = require('./userDesign.model');

// Subscription
Subscription.belongsTo(User,    { foreignKey: 'user_id',    as: 'user' });
Subscription.belongsTo(Plan,    { foreignKey: 'plan_id',    as: 'plan' });
Subscription.belongsTo(Payment, { foreignKey: 'payment_id', as: 'payment' });

// Order
Order.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Order.belongsTo(Plan, { foreignKey: 'plan_id', as: 'plan' });

// Payment
Payment.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });

// UserBusiness
UserBusiness.belongsTo(User,     { foreignKey: 'user_id',     as: 'user' });
UserBusiness.belongsTo(Business, { foreignKey: 'business_id', as: 'business' });

// UserDesign
UserDesign.belongsTo(UserBusiness, { foreignKey: 'user_business_id', as: 'user_business' });
UserDesign.belongsTo(Design,       { foreignKey: 'design_id',        as: 'design' });
UserDesign.belongsTo(Subscription, { foreignKey: 'subscription_id',  as: 'subscription' });
UserDesign.belongsTo(FreeTrial,    { foreignKey: 'free_trial_id',    as: 'free_trial' });

// FreeTrial
FreeTrial.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Design
Design.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });
