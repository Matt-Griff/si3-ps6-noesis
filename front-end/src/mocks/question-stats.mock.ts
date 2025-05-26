import { QuestionStats } from "src/models/stats/question-stats.model";

export const QUESTION_STATS_1: QuestionStats = {
    questionId: 1,
    time: 30,
    hintUsed: false,
    interactionReminderUsage: 0,
    numberOfFails: 1,
    skip: false
};
export const QUESTION_STATS_2: QuestionStats = {
    questionId: 2,
    time: 45,
    hintUsed: true,
    interactionReminderUsage: 1,
    numberOfFails: 0,
    skip: false
};
export const QUESTION_STATS_3: QuestionStats = {
    questionId:3,
    time: 60,
    hintUsed: false,
    interactionReminderUsage: 2,
    numberOfFails: 1,
    skip: true
};
export const QUESTION_STATS_4: QuestionStats = {
    questionId:4,
    time: 15,
    hintUsed: true,
    interactionReminderUsage: 0,
    numberOfFails: 0,
    skip: false
};
export const QUESTION_STATS_5: QuestionStats = {
    questionId:5,
    time: 20,
    hintUsed: false,
    interactionReminderUsage: 1,
    numberOfFails: 0,
    skip: false
};
export const QUESTION_STATS_6: QuestionStats = {
    questionId:6,
    time: 25,
    hintUsed: true,
    interactionReminderUsage: 0,
    numberOfFails: 1,
    skip: false
};
