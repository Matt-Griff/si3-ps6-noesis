const Joi = require("joi");
const BaseModel = require("../utils/base-model");
const Config = require("./config-model");

module.exports = new BaseModel("User", {
    id: Joi.string().required(),
    surname: Joi.string().required(),
    firstName: Joi.string().required(),
    dateOfBirth: Joi.date().required(),
    gender: Joi.string().required().valid('M', 'F'),
    profilePicture: Joi.string().default("../../"),
    configurationProfile: Joi.object().required(),
    dateOfCreation: Joi.string(),
    disorders: Joi.array().items(Joi.string()).default([]),
});