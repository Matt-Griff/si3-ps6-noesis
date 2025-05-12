const Joi = require('joi');
const BaseModel = require('../utils/base-model');

module.exports = new BaseModel('Quiz' , {
    id: Joi.string().required(),
    name: Joi.string().required(),
    theme: Joi.string().required(),
    description: Joi.string(),
    withImage: Joi.boolean().required(),
    image: Joi.string().required(),
})
