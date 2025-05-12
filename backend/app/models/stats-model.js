const Joi = require("joi");
const BaseModel = require("../utils/base-model");

const questionStatsSchema = Joi.object({
    questionId: Joi.number().required(),
    time: Joi.number().required(),
    hintUsed: Joi.boolean().required(),
    interactionReminderUsage: Joi.number().required(),
    numberOfFails: Joi.number().required(),
    skip: Joi.boolean().required()
});

const quizAttemptStatsSchema = Joi.object({
    avgTimePerQuestion: Joi.number().required(),
    avgNumberOfAttemptsPerQuestion: Joi.number().required(),
    avgInteractionRemindersPerQuestion: Joi.number().required(),
    avgScore: Joi.number().required(),
    avgRemovedAnswers: Joi.number().required(),
    hintRate: Joi.number().required(),
    skipRate: Joi.number().required()
});

module.exports = new BaseModel("Stats", {
    id: Joi.number().required(),
    userId: Joi.number().required(),
    quizId: Joi.number().required(),
    date: Joi.date().required(),
    globalStats: quizAttemptStatsSchema,
    questionStats: Joi.array().items(questionStatsSchema).required()
})