const Joi = require('joi');
const BaseModel = require('../utils/base-model');

module.exports = new BaseModel('Quiz' , {
    id: Joi.string().required(),
    name: Joi.string().required(),
    theme: Joi.string().required(),
    description: Joi.string(),
    questions: Joi.array().required(),
    withImage: Joi.boolean().required(),
    image: Joi.string().required(),
})
