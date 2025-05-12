import { QuizAttempt } from "src/models/stats/quiz-attempt.model";
import * as QuestionStats from "./question-stats.mock";
import { QUIZ_ATTEMPTS_STATS_TEST } from "./quiz-attempt-stats.mock";

export const QUIZ_ATTEMPT_MRLIA : QuizAttempt ={
    id: 1,
    userId:1,
    quizId:1,
    date: new Date(2025, 3, 23),
    globalStats: QUIZ_ATTEMPTS_STATS_TEST,    
    questionStats: [
        QuestionStats.QUESTION_STATS_1,
        QuestionStats.QUESTION_STATS_2,
        QuestionStats.QUESTION_STATS_3,
        QuestionStats.QUESTION_STATS_4,
        QuestionStats.QUESTION_STATS_5,
        QuestionStats.QUESTION_STATS_6
    ]
}
export const QUIZ_ATTEMPT_MRLIA2 : QuizAttempt ={
    id: 2,
    userId:1,
    quizId:1,
    date: new Date(2025, 2, 11),
    globalStats: {
        avgTimePerQuestion: 30,
        avgNumberOfAttempsPerQuestion: 2,
        avgInteractionRemindersPerQuestion: 1,
        avgScore: 67,
        avgRemovedAnswers: 0.5,
        hintRate: 0.3,
        skipRate: 0.2
        },       questionStats: [
        QuestionStats.QUESTION_STATS_1,
        QuestionStats.QUESTION_STATS_2,
        QuestionStats.QUESTION_STATS_3,
        QuestionStats.QUESTION_STATS_4,
        QuestionStats.QUESTION_STATS_5,
        QuestionStats.QUESTION_STATS_6
    ]
}

export const QUIZ_ATTEMPT_MRLIA3 : QuizAttempt ={
    id: 3,
    userId:1,
    quizId:1,
    date: new Date(2025, 3, 23),
    globalStats: {
        avgTimePerQuestion: 67,
        avgNumberOfAttempsPerQuestion: 1.75,
        avgInteractionRemindersPerQuestion: 2.3,
        avgScore: 45,
        avgRemovedAnswers: 0.5,
        hintRate: 0.56,
        skipRate: 0.34
        },       
    questionStats: [
        QuestionStats.QUESTION_STATS_1,
        QuestionStats.QUESTION_STATS_2,
        QuestionStats.QUESTION_STATS_3,
        QuestionStats.QUESTION_STATS_4,
        QuestionStats.QUESTION_STATS_5,
        QuestionStats.QUESTION_STATS_6
    ]
}

export const QUIZ_ATTEMPT_MRLIA4 : QuizAttempt ={
    id: 4,
    userId:1,
    quizId:1,
    date: new Date(2024, 4, 23),
    globalStats: {
        avgTimePerQuestion: 87,
        avgNumberOfAttempsPerQuestion: 4,
        avgInteractionRemindersPerQuestion: 3,
        avgScore: 18,
        avgRemovedAnswers: 1.5,
        hintRate: 0.87,
        skipRate: 0.56
        },    
    questionStats: [
        QuestionStats.QUESTION_STATS_1,
        QuestionStats.QUESTION_STATS_2,
        QuestionStats.QUESTION_STATS_3,
        QuestionStats.QUESTION_STATS_4,
        QuestionStats.QUESTION_STATS_5,
        QuestionStats.QUESTION_STATS_TEST
    ]
}

export const QUIZ_ATTEMPTS = [
    QUIZ_ATTEMPT_MRLIA,
    QUIZ_ATTEMPT_MRLIA2,
    QUIZ_ATTEMPT_MRLIA3,
    QUIZ_ATTEMPT_MRLIA4
]