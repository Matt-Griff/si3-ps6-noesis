import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class QuestionConfigurator extends E2EComponentFixture {
    get inputQuizName() {
        return this.page.getByPlaceholder("Entrez le titre de la question");
    }

    get inputHint() {
        return this.page.getByPlaceholder("Entrez un indice pour la question");
    }

    get selectDifficulty() {
        return this.page.locator(".difficulty-select");
    }

    get btnAddAnswer() {
        return this.page.getByRole("button", { name: "➕ Ajouter une réponse" });
    }

    get pWarningMessage() {
        return this.page.locator(".warning-message");
    }

    btnRemoveAnswer(id: number) {
        return this.page.locator("button", { hasText: "Supprimer" }).nth(id);
    }

    btnSelectCorrectAnswer(id: number) {
        return this.page.locator("label.correctAnswer").nth(id);
    }
    
    inputTextAnswer(id: number) {
        return this.page.getByRole('textbox', { name: 'Texte de la réponse :' }).nth(id);
    }

    inputImageAnswer(id: number) {
        return this.page.waitForSelector(`input#image-${id}`);
    }

    get btnReturn(){
        return this.page.locator("button.back-button");
    }

    get warningMessageContent1() {
        return 'Il faut au moins 2 réponses dont 1 bonne'
    }
}
