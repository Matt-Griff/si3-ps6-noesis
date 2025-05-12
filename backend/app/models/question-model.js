const Joi = require('joi');
const BaseModel = require('../utils/base-model');

module.exports = new BaseModel('Question', {
  id: Joi.string().required(),
  quizId: Joi.string().required(),
  intitule: Joi.string().required(),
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
