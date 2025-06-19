import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class QuizListFixture extends E2EComponentFixture {
    getQuizCard(quizName: string, quizDescription: string) {
        return this.page.locator(`div.quiz-item:has-text("${quizName}"):has-text("${quizDescription}")`);
    }

    getPlayButton(quizName: string, quizDescription: string) {
        return this.getQuizCard(quizName, quizDescription).locator('button:has-text("Jouer")');
    }

    getDeleteButton(quizName: string, quizDescription: string) {
        return this.getQuizCard(quizName, quizDescription).locator('button:has-text("Supprimer")');
    }

    getSupprissionConfirmationButton() {
        return this.page.locator('button:has-text("Oui")');
    }
}