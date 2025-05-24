const Joi = require('joi');
const BaseModel = require('../utils/base-model');

module.exports = new BaseModel('Answer' , {
    id: Joi.string().required(),
    questionId: Joi.string().required(),
    text: Joi.string().required(),
    image: Joi.string().optional().allow(""),
    isCorrect: Joi.boolean().required(),
    hidden: Joi.boolean().required(),
    nbClicked: Joi.number().integer().required(),
})