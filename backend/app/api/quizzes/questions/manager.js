const Question = require("../../../models/question-model");

const baseQuestion = [
    {
        id: "1",
        quizId: "1",
        intitule: "Quelle est la capitale de la France ?",
        hint: "Le nom commence par un P",
        answerChecked: false,
        showValidationButton: false,
        showNextButton: false,
        numberOfErrors: 0,
        difficulty: "easy",
        answered: false
    },
    {
        id: "2",
        intitule: "Dans quel pays se trouve le désert du Sahara ?",
        quizId: "1",
        hint: "Le pays est en Afrique",
        answerChecked: false,
        showValidationButton: false,
        showNextButton: false,
        numberOfErrors: 0,
        difficulty: "easy",
        answered: false
    },
];

const setup = () => {
    baseQuestion.forEach(q => Question.create(q));  
    console.log("Question setup done" + JSON.stringify(Question.get()));
    return Question.get();
};



module.exports = { setup };
