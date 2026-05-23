const Joi = require('joi');

exports.createUser = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  mobile: Joi.string().min(10).max(15).required(),
  role: Joi.string().valid('ADMIN', 'DESIGNER', 'CUSTOMER_SUPPORT', 'USER').default('USER'),
});

exports.updateUser = Joi.object({
  name: Joi.string().min(2).max(100),
  email: Joi.string().email(),
  password: Joi.string().min(6),
  mobile: Joi.string().min(10).max(15),
  role: Joi.string().valid('ADMIN', 'DESIGNER', 'CUSTOMER_SUPPORT', 'USER'),
});
