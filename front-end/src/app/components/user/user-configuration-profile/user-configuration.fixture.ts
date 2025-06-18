import { E2EComponentFixture } from 'e2e/e2e-component.fixture';

export class UserConfigurationFixture extends E2EComponentFixture {
    getHintDelaySlider() {
        return this.page.locator('input#hintAfterXSeconds');
    }

    getInteractionReminderToggle() {
        return this.page.locator('#configContainer3 .switch input[type="checkbox"]');
        }


    getInteractionReminderSlider() {
        return this.page.locator('input#interactionReminderAfterXSeconds');
    }

    getRemoveAnswerToggle() {
        return this.page.locator('#configContainer4 input[type="checkbox"]');
        }



    getRemoveAnswerSlider() {
        return this.page.locator('input#RemoveAnswerAfterXFails');
    }

    getSkipQuestionToggle() {
        return this.page.locator('#configContainer5 input[type="checkbox"]');
    }


    getSkipQuestionSlider() {
        return this.page.locator('input#skipToNextQuestionAfterXFails');
    }

    getConfirmationBeforeValidationToggle() {
        return this.page.locator('#configContainer6 .slider');
    }

    getBackButton() {
        return this.page.locator('#back-button');
    }


    getMaxAnswersSlider() {
        return this.page.locator('input#maximumOfAnswersPerQuestion');
    }

    getFontSizeSelect() {
        return this.page.locator('select#fontSize');
    }

    getImageSizeSelect() {
        return this.page.locator('select#imageSize');
    }

    getSaveButton() {
        return this.page.locator('button#saveButton');
    }
}
