import { ConfigurationProfile } from "src/models/configuration-profile.model";
import { FontSize, ImageSize } from "src/models/configuration-profile.model";

export const CONFIG_MRLIA: ConfigurationProfile = {
    fontSize: FontSize.Small,
    imageSize: ImageSize.Small,
    // themes: ['Géographie', 'Football'],
    hintAfterXSeconds: 10,
    interactionReminderAfterXSeconds: 15,
    RemoveAnswerAfterXFails: 1,
    skipToNextQuestionAfterXFails: 0,
    confirmationBeforeValidation: false,
    maximumOfAnswersPerQuestion: 4,
}