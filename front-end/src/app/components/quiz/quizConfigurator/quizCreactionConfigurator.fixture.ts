import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class QuizCreationConfiguratorFixture extends E2EComponentFixture {

    get quizName() {
        return this.page.getByPlaceholder("Entrez le nom du quiz");
    }
    get theme() {
        return this.page.locator('select.form-select')
    }
    get description() {
        return this.page.getByPlaceholder("Entrez une description du quiz");
    }
    get buttonAjouterQuestion() {
        return this.page.getByRole("button", { name: "➕ Ajouter une question" });
    }
    get warningMessage() {
        return this.page.locator('p.warning-message');
    }
    get buttonEnregistrer() {
        return this.page.locator('button:has-text("Enregistrer le quiz")');
    }
    get buttonAnnuler() {
        return this.page.locator('button:has-text("Annuler")');
    }
    getButtonSupprimerQuestionX(numero: number) {
        return this.page.locator('button:has-text("Supprimer")').nth(numero-1);
    }
    //messages d'erreurs
    get nomQuizPasDefinit() {
        return "Le nom du quiz n'est pas défini";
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
    getQuestionXIncomplete(numero:number) {
        return " L'intitulé de la question n°" + numero + " est incomplet ";
    }

}