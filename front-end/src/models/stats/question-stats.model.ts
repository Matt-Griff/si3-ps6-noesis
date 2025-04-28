export interface QuestionStats {
    time: number; //secondes
    hintUsed: boolean;
    interactionReminderUsage: number; //0 ou plus
    numberOfFails: number;
    skip: boolean;
    
}
