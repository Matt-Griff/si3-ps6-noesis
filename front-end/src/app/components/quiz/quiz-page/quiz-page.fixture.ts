import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class QuizPageFixture extends E2EComponentFixture {
    getIndice(){
        return this.page.waitForSelector('div.indice-container-all');
    }

    getInteractionReminder(){
        return this.page.waitForSelector('div.interaction-reminder-container');
    }

    getAnswerButton(answer: string) {
        return this.page.locator(`button:has-text("${answer}")`);
    }

    getValidateButton() {
        return this.page.waitForSelector("button:has-text('Valider mon choix')");
    }

    getNextButton() {
        return this.page.locator('button:has-text("Suivant")');
    }

    getReturnButton() {
        return this.page.waitForSelector('p:has-text("Menu principal")');
    }

    getNumberOfAnswers() {
        return this.page.locator('btn.answer-btn-quiz').count();
    }

    getHint(){
        return this.page.locator('div.indice-container');
    }
 

    getConfimationButton() {
        return this.page.locator('div.validation-buttons');
    }

    getMessage() {
        return this.page.locator('div.feedback-message');
    }

    getFeedbackAnswer() {
        return this.page.locator('div.feedback-answer');
    }
    getQuestion() {
        return this.page.locator('div.question-quiz');
    }

    getFeedBack(){
        return this.page.locator('div.feedback-answer');
    }

    getCorrectAnswer() {
        return this.page.locator('.answer-btn-quiz[data-correct="true"]');
    }

}