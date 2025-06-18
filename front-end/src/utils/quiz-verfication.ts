import { Answer, Question } from "src/models/question.model";
import { Quiz } from "src/models/quiz.model";

const isAnswerValid = (answer: Answer, question:Question, questionId: number, answerId: number) => {
    if(!answer.text || answer.text.startsWith("default")) {
        return {
            isPassed:false,
            message: "Le texte de la réponse n°" + answerId + " de la question " + questionId + " est incomplet"
        };
    }
    if(answer.isCorrect === undefined) {
        return {
            isPassed:false,
            message: "La réponse n°" + answerId + " de la question "+ questionId +" n'est pas définie comme correcte ou incorrecte"
        };
    }

    return {
        isPassed:true,
        message: ""
    }
}

const isQuestionValid = (question: Question, questionId: number) => {
    if(!question.intitule || question.intitule.startsWith("default")) {
        return {
            isPassed: false,
            message: "L'intitulé de la question n°" + questionId + " est incomplet"
        }
    }
    if(!question.answers || question.answers.length < 2) {
        return {
            isPassed: false,
            message: "Il faut au moins deux réponses pour la question n°" + questionId
        };
    }
    if(!question.answers.some((answer) => answer.isCorrect)) {
        return {
            isPassed: false,
            message: "Il faut au moins une réponse correcte pour la question n°" + questionId
        }
    }
    
    let answerId = 1;
    for(const answer of question.answers) {
        const answerValidation = isAnswerValid(answer, question, questionId, answerId);
        if(!answerValidation.isPassed) {
            return {
                isPassed: false,
                message: answerValidation.message
            }
        }
        answerId++;
    }

    return {
        isPassed: true,
        message: ""
    }

}

const isQuizValid = (quiz: Quiz) => {
    if(!quiz.name || quiz.name.startsWith("default")) {
        return {
            isPassed: false,
            message: "Le nom du quiz n'est pas défini"
        }
    }

    if(!quiz.theme || quiz.theme.startsWith("default")) {
        return {
            isPassed: false,
            message: "Le thème du quiz n'est pas défini"
        }
    }

    if(!quiz.description || quiz.description.startsWith("default")) {
        return {
            isPassed: false,
            message: "La description du quiz n'est pas définie"
        }
    }

    if(!quiz.questions || quiz.questions.length < 2) {
        return {
            isPassed: false,
            message: "Le quiz doit contenir au moins deux questions"
        }
    }

    let questionId = 1;
    for(const question of quiz.questions) {
        const questionValidation = isQuestionValid(question, questionId);
        if(!questionValidation.isPassed) {
            return {
                isPassed: false,
                message: questionValidation.message
            }
        }
        questionId++;
    }

    return {
        isPassed: true,
        message: ""
    }

}

export const isQuizVerificationValid = (quiz: Quiz) => {
    return isQuizValid(quiz);
}