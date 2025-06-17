import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class QuizCreationConfiguratorFixture extends E2EComponentFixture {

    getInputByLabel(label: string) {
        return this.page.locator(`label:has-text("${label}")`).locator('input');
    }
    get quizName() {
        return this.getInputByLabel("Nom du quiz:");
    }
    get theme() {
        return this.getInputByLabel("Thème:");
    }
    get description() {
        return this.getInputByLabel("Description:");
    }
    get buttonAjouterQuestion() {
        return this.page.locator('button:has-text("Ajouter une question")');
    }
    get warningMessage() {
        return this.page.locator('.warning-message');
    }
    get buttonEnregistrer() {
        return this.page.locator('button:has-text("Enregistrer le quiz")');
    }
    get buttonAnnuler() {
        return this.page.locator('button:has-text("Annuler")');
    }
    //messages d'erreurs
    get nomQuizPasDefinit() {
        return "Le quiz doit contenir au moins deux questions";
    }
    get themePasDefinit() {
        return "Le thème du quiz n'est pas défini";
    }
    get descriptionPasDefinit() {
        return "La description du quiz n'est pas définie";
    }
    get questionsPasDefinit() {
        return "Le quiz doit contenir au moins deux questions";
    }

}