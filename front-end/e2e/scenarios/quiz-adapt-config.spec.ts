import { test, expect, request } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { NavbarQuizPageFixture } from 'src/app/components/navbar-quiz-page/navbar-quiz-page.fixture';
import { QuizPageFixture } from 'src/app/components/quiz/quiz-page/quiz-page.fixture';
import { QuizListFixture } from 'src/app/components/quiz/quizList/quizList.fixture';
import { UserProfileSelectionPageFixture } from 'src/app/components/user/user-profile-selection-page/user-profile-selection-page.fixture';

function getImageSizeRatio(imageSize: string): number {
    switch (imageSize) {
      case 'Small':
        return 0.7;
      case 'Medium':
        return 0.9;
      case 'Large':
        return 1.0;
      default:
        return 0.9;
    }
  }  

function getFontSize(fontSize: string): string {
    switch (String(fontSize)) {
      case 'Small':
        return '1em';
      case 'Medium':
        return '2em';
      case 'Large':
        return '3em';
      default:
        return '1em';
    }
}

test.describe('Quiz adapt config', () => {
    test('Test quiz adapt config', async ({ page }) => {
        await page.goto(testUrl);

        const navbarQuizPageFixture = new NavbarQuizPageFixture(page);

        await expect(page).toHaveURL("http://localhost:4200/homepage");
        

        await expect(navbarQuizPageFixture.whoIsConnected).toHaveText("Admin");

        // Click on the "Gestion des profils" button
        await navbarQuizPageFixture.gestionProfilsButton.click();
        await expect(page).toHaveURL("http://localhost:4200/profile-selection");
        

        // Click on connexion button
        const userProfileSelectionPageFixture = new UserProfileSelectionPageFixture(page);
        await userProfileSelectionPageFixture.getUserConnectButton("Jean", "Lia", "01/06/2025").click();
        
        await expect(page).toHaveURL("http://localhost:4200/homepage");
        await expect(navbarQuizPageFixture.whoIsConnected).toHaveText("Lia");

        // Requête GET pour récupérer la config
        const context = await request.newContext();
        const response = await context.get('http://localhost:9428/api/users/1749981453904');

        // Vérifie que la requête a réussi
        expect(response.ok()).toBeTruthy();

        // Récupère les données JSON de la réponse
        const jsonResponse = await response.json();
        const config = jsonResponse["configurationProfile"];

        const hintAfterXSeconds = config.hintAfterXSeconds;
        const interactionReminderAfterXSeconds = config.interactionReminderAfterXSeconds;
        const RemoveAnswerAfterXFails = config.RemoveAnswerAfterXFails;
        const skipToNextQuestionAfterXFails = config.skipToNextQuestionAfterXFails;
        const confirmationBeforeValidation = config.confirmationBeforeValidation;
        const fontSize = config.fontSize;
        const imageSize = config.imageSize;
        const maximumOfAnswersPerQuestion = config.maximumOfAnswersPerQuestion;

        // Click sur le quiz 
        const quizList = new QuizListFixture(page);
        await quizList.getPlayButton("La geographie du monde","Testez vos connaissances sur le monde !").click();

        // Vérification des configurations du quiz
        const timeStart = new Date().getTime();

        // Vérification de l'URL du quiz
        await expect(page).toHaveURL("http://localhost:4200/quizPage/1747033471424");
    
        const quizPage = new QuizPageFixture(page);
        await quizPage.getIndice();

        let timeEnd = new Date().getTime();
        expect(timeEnd - timeStart).toBeLessThan(hintAfterXSeconds * 1000 + 1000);

        await quizPage.getInteractionReminder();
        timeEnd = new Date().getTime();

        expect(timeEnd - timeStart).toBeLessThan(interactionReminderAfterXSeconds * 1000 + 1000);

        // Vérification du nombre de réponses
        const numberOfAnswers = await quizPage.getNumberOfAnswers();
        expect(numberOfAnswers).toBeLessThanOrEqual(maximumOfAnswersPerQuestion);

        // Vérification du contenu de l'indice
        const hint = await quizPage.getHint();
        expect(await hint.textContent()).toContain("Le nom commence par un P");
        
        const remInPx = await page.evaluate(() => {
            return parseFloat(getComputedStyle(document.documentElement).fontSize);
        });


        let suivant = await quizPage.getNextButton();
        await expect(suivant).not.toBeVisible();

        let requestBtn = quizPage.getAnswerButton("Paris");

        // Vérification de la taille de la taille des images
        const image = requestBtn.locator('img');
        const imageBox = await image.boundingBox();
        if(imageBox) {
            const width = await requestBtn.evaluate((el) => el.getBoundingClientRect().width);
            expect(imageBox.width).toBeGreaterThanOrEqual((width * (getImageSizeRatio(imageSize) - 0.5)) - remInPx);
        }

        // Vérification de la taille de la police
        const fontSizeInPx = getFontSize(fontSize);
        const text = await requestBtn.locator('div.caption');
        await expect(text).toHaveCSS('font-size', parseFloat(fontSizeInPx) * remInPx + 'px');

        // Clique sur le bouton de réponse
        await expect(requestBtn).toBeVisible();
        await requestBtn.click();

        let msg = await quizPage.getMessage();
        await expect(msg).toBeVisible();
        await expect(msg).toHaveText("✅ Bravo, bonne réponse !");

        await expect(suivant).toBeVisible();
        await suivant.click();

        // Question suivante
        suivant = await quizPage.getNextButton();
        await expect(suivant).not.toBeVisible();

        requestBtn = quizPage.getAnswerButton("Inde");
        await expect(requestBtn).toBeVisible();
        let cpt = 0;
        while( cpt < RemoveAnswerAfterXFails) {
            await requestBtn.click();
            cpt++;
        }
        await expect(requestBtn).not.toBeVisible();
        requestBtn = quizPage.getAnswerButton("Australie");
        await expect(requestBtn).toBeVisible();
        await requestBtn.click();

        await expect(suivant).not.toBeVisible();

        // Vérification du message de confirmation
        msg = await quizPage.getFeedbackAnswer();
        expect(msg).toBeVisible();
        expect(await msg.textContent()).toContain("La reponse était Égypte");
        
        // Fin du quiz
        let returnBtn = await quizPage.getReturnButton();
        await returnBtn.click();

        // Vérification homepage
        await expect(page).toHaveURL("http://localhost:4200/homepage");

    });
});

