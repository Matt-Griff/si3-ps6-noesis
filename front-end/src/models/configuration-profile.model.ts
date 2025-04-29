export interface ConfigurationProfile {
    fontSize: FontSize;
    imageSize: ImageSize;
    // themes: string[];
    hintAfterXSeconds: number;
    interactionReminderAfterXSeconds: number;
    RemoveAnswerAfterXFails: number;
    skipToNextQuestionAfterXFails: number;
    confirmationBeforeValidation: boolean;
    maximumOfAnswersPerQuestion: number;
    userId: string;
}

export enum FontSize {
    Small = 'Small',
    Medium = 'Medium',
    Large = 'Large'
}
export enum ImageSize {
    Small = 'Small',
    Medium = 'Medium',
    Large = 'Large'
}