import { Page } from "@playwright/test";
import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class QuizModificatorFixture extends E2EComponentFixture {

    constructor(page: Page){
        super(page);
    }

    getTestPlayButton(quizName: string) {
        return this.page.locator('.quiz-item', {hasText: quizName,}).locator('.play-button');
    }

}