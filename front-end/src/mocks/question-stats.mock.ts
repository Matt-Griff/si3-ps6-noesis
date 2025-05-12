import { QuestionStats } from "src/models/stats/question-stats.model";

export const QUESTION_STATS_1: QuestionStats = {
    id:1,
    questionId: 1,
    time: 30,
    hintUsed: false,
    interactionReminderUsage: 0,
    numberOfFails: 1,
    skip: false
};
export const QUESTION_STATS_2: QuestionStats = {
    id:2,
    questionId: 2,
    time: 45,
    hintUsed: true,
    interactionReminderUsage: 1,
    numberOfFails: 0,
    skip: false
};
export const QUESTION_STATS_3: QuestionStats = {
    id:3,
    questionId:3,
    time: 60,
    hintUsed: false,
    interactionReminderUsage: 2,
    numberOfFails: 1,
    skip: true
};
export const QUESTION_STATS_4: QuestionStats = {
    id:4,
    questionId:4,
    time: 15,
    hintUsed: true,
    interactionReminderUsage: 0,
    numberOfFails: 0,
    skip: false
};
export const QUESTION_STATS_5: QuestionStats = {
    id:5,
    questionId:5,
    time: 20,
    hintUsed: false,
    interactionReminderUsage: 1,
    numberOfFails: 0,
    skip: false
};
export const QUESTION_STATS_6: QuestionStats = {
    id:6,
    questionId:6,
    time: 25,
    hintUsed: true,
    interactionReminderUsage: 0,
    numberOfFails: 1,
    skip: false
};
