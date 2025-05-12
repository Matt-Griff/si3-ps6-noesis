const Joi = require('joi');
const BaseModel = require('../utils/base-model');
const AnswerModel = require('./answer-model');

module.exports = new BaseModel('Question', {
  id: Joi.string().required(),
  intitule: Joi.string().required(),
  answers: Joi.array().required(),
  img: Joi.string(),
  selectedOptionId: Joi.string(),
  message: Joi.string(),
  answerChecked: Joi.boolean().required(),
  showValidationButton: Joi.boolean().required(),
  showNextButton: Joi.boolean().required(),
  numberOfErrors: Joi.number().integer().required(),
  hint: Joi.string(),
  difficulty: Joi.string().valid('easy', 'medium', 'hard').required(),
  answered: Joi.boolean().required(),
});
