import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class quizListFixture extends E2EComponentFixture {
    getQuizCard(quizName: string, quizDescription: string) {
        return this.page.locator(`div.game-component:has-text("${quizName}"):has-text("${quizDescription}")`);
    }

    getPlayButton(quizName: string, quizDescription: string) {
        return this.getQuizCard(quizName, quizDescription).locator('button:has-text("Jouer")');
    }
}