const Joi = require('joi');
const BaseModel = require('../utils/base-model');

module.exports = new BaseModel('Config' , {
     fontSize: Joi.string().required().valid('small', 'medium', 'large').default('medium'),
     imageSize: Joi.string().required().valid('small', 'medium', 'large').default('medium'),
     hintAfterXSeconds : Joi.number().integer().required(),
     interactionReminderAfterXSeconds: Joi.number().integer().required(),
     RemoveAnswerAfterXFails: Joi.number().integer().required(),
     skipToNextQuestionAfterXFails: Joi.number().integer().required(),
     confirmationBeforeValidation: Joi.boolean().required(),
     maximumOfAnswersPerQuestion: Joi.number().integer().required(),
     userId: Joi.string().required(),
});