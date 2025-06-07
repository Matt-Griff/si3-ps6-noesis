const Joi = require('joi');
const BaseModel = require('../utils/base-model');

module.exports = new BaseModel('Question', {
  id: Joi.string().required(),
  quizId: Joi.string().required(),
  intitule: Joi.string().required(),
  img: Joi.string().optional(),
  selectedOptionId: Joi.string().optional(),
  message: Joi.string().allow("").optional(),
  answerChecked: Joi.boolean().required(),
  showValidationButton: Joi.boolean().required(),
  showNextButton: Joi.boolean().required(),
  numberOfErrors: Joi.number().integer().required(),
  hint: Joi.string().allow("").optional(),
  difficulty: Joi.string().valid('easy', 'medium', 'hard').required(),
  answered: Joi.boolean().required(),
});
