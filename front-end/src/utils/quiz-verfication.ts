import { Answer, Question } from "src/models/question.model";
import { Quiz } from "src/models/quiz.model";

const isAnswerValid = (answer: Answer, question:Question) => {
    if(!answer.text || answer.text.startsWith("default")) {
        return {
            isPassed:false,
            message: "Le texte de la réponse n°" + answer.id + " de la question " + question.id + " est incomplet"
        };
    }
    if(answer.isCorrect === undefined) {
        return {
            isPassed:false,
            message: "La réponse n°" + answer.id + " de la question "+ question.id +" n'est pas définie comme correcte ou incorrecte"
        };
    }

    return {
        isPassed:true,
        message: ""
    }
}

const isQuestionValid = (question: Question) => {
    if(!question.intitule || question.intitule.startsWith("default")) {
        return {
            isPassed: false,
            message: "L'intitulé de la question n°" + question.id + " est incomplet"
        }
    }
    if(!question.answers || question.answers.length < 2) {
        return {
            isPassed: false,
            message: "Il faut au moins deux réponses pour la question n°" + question.id
        };
    }
    if(!question.answers.some((answer) => answer.isCorrect)) {
        return {
            isPassed: false,
            message: "Il faut au moins une réponse correcte pour la question n°" + question.id
        }
    }
    
    for(const answer of question.answers) {
        const answerValidation = isAnswerValid(answer, question);
        if(!answerValidation.isPassed) {
            return {
                isPassed: false,
                message: answerValidation.message
            }
        }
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

    for(const question of quiz.questions) {
        const questionValidation = isQuestionValid(question);
        if(!questionValidation.isPassed) {
            return {
                isPassed: false,
                message: questionValidation.message
            }
        }
    }

    return {
        isPassed: true,
        message: ""
    }

}

export const isQuizVerificationValid = (quiz: Quiz) => {
    return isQuizValid(quiz);
}