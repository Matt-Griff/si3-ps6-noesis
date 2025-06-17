import { test, expect, request } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { NavbarQuizPageFixture } from 'src/app/components/navbar-quiz-page/navbar-quiz-page.fixture';
import { QuizCreationConfiguratorFixture } from 'src/app/components/quiz/quizConfigurator/quizCreactionConfigurator.fixture';

test.describe('Create quiz scenario', () => {
    test('Test create quiz scenario', async ({ page }) => {
        await page.goto(testUrl);

        const navbarQuizPageFixture = new NavbarQuizPageFixture(page);
        const quizCreationConfiguratorFixture = new QuizCreationConfiguratorFixture(page);

        await expect(page).toHaveURL("http://localhost:4200/homepage");
        await expect(navbarQuizPageFixture.whoIsConnected).toHaveText("Admin");

        await test.step('Click on "Nouveau quiz', async () => {
            await navbarQuizPageFixture.newQuizButton.click();
            await expect(page).toHaveURL("http://localhost:4200/quiz-creation");
        });
        await test.step('Fill the quiz creation form', async () => {
            const messageErreur = quizCreationConfiguratorFixture.warningMessage;
            //on test d'enregsitrer on attend le msg d'erreur nom du quiz
            const buttonEnregistrer = quizCreationConfiguratorFixture.buttonEnregistrer;
            await expect(buttonEnregistrer).toBeVisible();
            await buttonEnregistrer.click();
            await expect(messageErreur).toContainText(quizCreationConfiguratorFixture.nomQuizPasDefinit);
            
            //on remplit le nom du quiz
            const quizNameInput = quizCreationConfiguratorFixture.quizName;
            await expect(quizNameInput).toBeVisible();
            await quizNameInput.fill('Quiz de test');await quizNameInput.fill('Quiz de test');
            //on test d'enregsitrer on attend le msg d'erreur theme du quiz
            await buttonEnregistrer.click();
            await expect(messageErreur).toContainText(quizCreationConfiguratorFixture.themePasDefinit);
            //on remplit le theme du quiz
            const themeInput = quizCreationConfiguratorFixture.theme;
            await expect(themeInput).toBeVisible();
            await themeInput.selectOption('Animaux');
            //on test d'enregsitrer on attend le msg d'erreur description du quiz
            await buttonEnregistrer.click();
            await expect(messageErreur).toContainText(quizCreationConfiguratorFixture.descriptionPasDefinit);
            //on remplit la description du quiz
            const descriptionInput = quizCreationConfiguratorFixture.description;
            await expect(descriptionInput).toBeVisible();
            await descriptionInput.fill('Description du quiz de test');
            //on test d'enregsitrer on attend le msg d'erreur questions du quiz
            await buttonEnregistrer.click();
            await expect(messageErreur).toContainText(quizCreationConfiguratorFixture.questionsPasDefinit);
        });

        await test.step('Add a new question', async () => {
            
        });
    });
});