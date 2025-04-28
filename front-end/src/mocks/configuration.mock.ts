import { ConfigurationProfile } from "src/models/configuration-profile.model";
import { FontSize, ImageSize } from "src/models/configuration-profile.model";

export const CONFIG_MRLIA: ConfigurationProfile = {
    userId: "MRLIA",
    fontSize: FontSize.Large,
    imageSize: ImageSize.Large,
    // themes: ['Géographie', 'Football'],
    hintAfterXSeconds: 10,
    interactionReminderAfterXSeconds: 15,
    RemoveAnswerAfterXFails: 2,
    skipToNextQuestionAfterXFails: 1,
    confirmationBeforeValidation: false,
    maximumOfAnswersPerQuestion: 4,
}

export const CONFIG_PRECILIA: ConfigurationProfile = {
    userId: "MMEPRECILIA",
    fontSize: FontSize.Large,
    imageSize: ImageSize.Large,
    hintAfterXSeconds: 10,
    interactionReminderAfterXSeconds: 15,
    RemoveAnswerAfterXFails: 2,
    skipToNextQuestionAfterXFails: 5,
    confirmationBeforeValidation: true,
    maximumOfAnswersPerQuestion: 2,
}