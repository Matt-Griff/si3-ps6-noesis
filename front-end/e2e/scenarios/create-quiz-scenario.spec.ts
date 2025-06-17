import { test, expect, request } from '@playwright/test';
import { newQuestionUrl, testUrl } from 'e2e/e2e.config';
import { NavbarQuizPageFixture } from 'src/app/components/navbar-quiz-page/navbar-quiz-page.fixture';
import { QuestionConfigurator } from 'src/app/components/quiz/questionConfigurator/questionConfigurator.fixture';
import { QuizCreationConfiguratorFixture } from 'src/app/components/quiz/quizConfigurator/quizCreactionConfigurator.fixture';

test.describe('Create quiz scenario', () => {
    test('Test create quiz scenario', async ({ page }) => {
        test.setTimeout(60000);
        await page.goto(testUrl);

        const navbarQuizPageFixture = new NavbarQuizPageFixture(page);
        const quizCreationConfiguratorFixture = new QuizCreationConfiguratorFixture(page);

        await expect(page).toHaveURL(testUrl + "/homepage");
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

        for(let i = 0; i < 2; i++) {
            await test.step('Add a new question', async () => {
                const addQuestionButton = quizCreationConfiguratorFixture.buttonAjouterQuestion;
                await expect(addQuestionButton).toBeVisible();
                await addQuestionButton.click();
        
                await expect(page).toHaveURL(newQuestionUrl);
                const questionConfiguratorFixture = new QuestionConfigurator(page);
    
                await expect(questionConfiguratorFixture.inputQuizName).toBeVisible();
                await expect(questionConfiguratorFixture.inputHint).toBeVisible();
                await expect(questionConfiguratorFixture.selectDifficulty).toBeVisible();
                await expect(questionConfiguratorFixture.btnAddAnswer).toBeVisible();
                await expect(questionConfiguratorFixture.pWarningMessage).toBeVisible();
                await expect(questionConfiguratorFixture.btnReturn).toBeVisible();
    
                // Fill the question form
                await questionConfiguratorFixture.inputQuizName.fill('Question de test');
                await questionConfiguratorFixture.inputHint.fill('Indice de la question de test');
                await questionConfiguratorFixture.selectDifficulty.selectOption('Facile');
    
                // Check the warning message
                await expect(questionConfiguratorFixture.pWarningMessage).toContainText(questionConfiguratorFixture.warningMessageContent1);
                await expect(questionConfiguratorFixture.pWarningMessage).toBeVisible();
    
                // Add answers
                await questionConfiguratorFixture.btnAddAnswer.click();
                await (await questionConfiguratorFixture.inputTextAnswer(0)).fill('Réponse 1 - Fausse');
                await questionConfiguratorFixture.btnSelectCorrectAnswer(0).click();
                await questionConfiguratorFixture.btnAddAnswer.click();
                await (await questionConfiguratorFixture.inputTextAnswer(1)).fill('Réponse 2 - Correcte');
                await questionConfiguratorFixture.btnSelectCorrectAnswer(1).click();


                // retourner au quiz
                await questionConfiguratorFixture.btnReturn.click();
                await expect(page).toHaveURL(testUrl+"/quiz-creation");
            });
        }

        await test.step('Save the quiz', async () => {
            const buttonEnregistrer = quizCreationConfiguratorFixture.buttonEnregistrer;
            await expect(buttonEnregistrer).toBeVisible();
            await buttonEnregistrer.click();
            await expect(page).toHaveURL( testUrl+ "/homepage");
        });
       
    });
});