import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class UserConfigurationFixture extends E2EComponentFixture {

    //input temps affichage indice
    get inputTempsAffichageIndice() {
        return this.page.locator('#hintAfterXSeconds');
    }

    //Rappels interaction :
        //input activer/desactiver
    get switchRappelInteraction() {


        return this.page.locator('.switch').first();
    }
    
        //input rappel interaction
    get inputRappelInteraction() {
        return this.page.locator('#interactionReminderAfterXSeconds');
    }

    //Supression réponses
        //input activer/desactiver
    get switchSupressionReponses() {
        return this.page.locator('.switch').nth(1);
    }
        //input supression réponse
    get inputSupressionReponses() {
        return this.page.locator('#RemoveAnswerAfterXFails');
    }

    //Skip question
        //input activer/desactiver
    get switchSkipQuestion() {
        return this.page.locator('.switch').nth(2);
    }
        //input skip question
    get inputSkipQuestion() {
        return this.page.locator('#skipToNextQuestionAfterXFails');

    }
    //Modale confirmation
        //input activer/desactiver
    get switchModaleConfirmation() {
        return this.page.locator('.switch').nth(3);
    }
    //Maximum de questions
        //input nb réponses maxmium par question
    get inputNbReponsesMax() {
        return this.page.locator('#maximumOfAnswersPerQuestion');
    }
    //select taille police
    get selectTaillePolice() {
        return this.page.locator('#fontSize');
    }
    //select taille images
    get selectTailleImages() {
        return this.page.locator('#imageSize');
    }
    //bouton sauvegarder
    get buttonSauvegarder() {
        return this.page.locator('button:has-text("Sauvegarder")');
    }
    //buton retour
    get buttonRetour() {
        return this.page.locator('button:has-text("Retour")');
    }
}