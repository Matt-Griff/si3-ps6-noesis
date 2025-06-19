import { test, expect, request } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { NavbarQuizPageFixture } from 'src/app/components/navbar-quiz-page/navbar-quiz-page.fixture';
import { QuestionConfigurator } from 'src/app/components/quiz/questionConfigurator/questionConfigurator.fixture';
import { QuizPageFixture } from 'src/app/components/quiz/quiz-page/quiz-page.fixture';
import { QuizCreationConfiguratorFixture } from 'src/app/components/quiz/quizConfigurator/quizCreactionConfigurator.fixture';
import { QuizListFixture } from 'src/app/components/quiz/quizList/quizList.fixture';
import { UserProfileSelectionPageFixture } from 'src/app/components/user/user-profile-selection-page/user-profile-selection-page.fixture';

test.describe('Create quiz and play it completely', () => {
    test('Quiz creation', async ({ page }) => {
        test.setTimeout(60000);
        await page.goto(testUrl);

        const navbarQuizPageFixture = new NavbarQuizPageFixture(page);
        const quizCreationConfiguratorFixture = new QuizCreationConfiguratorFixture(page);

        await expect(page).toHaveURL(testUrl + '/homepage');
        await expect(navbarQuizPageFixture.whoIsConnected).toHaveText('Admin');

        await test.step('Click on "Nouveau quiz', async () => {
            await navbarQuizPageFixture.newQuizButton.click();
            await expect(page).toHaveURL(testUrl + '/quiz-creation');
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
            await quizNameInput.fill('Quiz de test');
            await quizNameInput.fill('Quiz de test');
            //on test d'enregsitrer on attend le msg d'erreur theme du quiz
            await buttonEnregistrer.click();
            await expect(messageErreur).toContainText(
                quizCreationConfiguratorFixture.themePasDefinit
            );
            //on remplit le theme du quiz
            const themeInput = quizCreationConfiguratorFixture.theme;
            await expect(themeInput).toBeVisible();
            await themeInput.selectOption('Animaux');
            //on test d'enregsitrer on attend le msg d'erreur description du quiz
            await buttonEnregistrer.click();
            await expect(messageErreur).toContainText(
                quizCreationConfiguratorFixture.descriptionPasDefinit
            );
            //on remplit la description du quiz
            const descriptionInput = quizCreationConfiguratorFixture.description;
            await expect(descriptionInput).toBeVisible();
            await descriptionInput.fill('Description du quiz de test');
            //on test d'enregsitrer on attend le msg d'erreur questions du quiz
            await buttonEnregistrer.click();
            await expect(messageErreur).toContainText(
                quizCreationConfiguratorFixture.questionsPasDefinit
            );
        });

        await test.step('Add anempty question', async () => {
            const addQuestionButton = quizCreationConfiguratorFixture.buttonAjouterQuestion;
            await expect(addQuestionButton).toBeVisible();
            await addQuestionButton.click();

            await expect(page).toHaveURL(testUrl + "/question-config");
            const questionConfiguratorFixture = new QuestionConfigurator(page);

            await expect(questionConfiguratorFixture.inputQuizName).toBeVisible();
            await expect(questionConfiguratorFixture.inputHint).toBeVisible();
            await expect(questionConfiguratorFixture.selectDifficulty).toBeVisible();
            await expect(questionConfiguratorFixture.btnAddAnswer).toBeVisible();
            await expect(questionConfiguratorFixture.pWarningMessage).toBeVisible();
            await expect(questionConfiguratorFixture.btnReturn).toBeVisible();

            await expect(questionConfiguratorFixture.pWarningMessage).toContainText(
                questionConfiguratorFixture.warningMessageContent1
            );
            await questionConfiguratorFixture.btnReturn.click();
        });

        await test.step('Add a new complete question', async () => {
            const addQuestionButton = quizCreationConfiguratorFixture.buttonAjouterQuestion;
            await expect(addQuestionButton).toBeVisible();
            await addQuestionButton.click();

            await expect(page).toHaveURL(testUrl + "/question-config");
            const questionConfiguratorFixture = new QuestionConfigurator(page);

            await expect(questionConfiguratorFixture.inputQuizName).toBeVisible();
            await expect(questionConfiguratorFixture.inputHint).toBeVisible();
            await expect(questionConfiguratorFixture.selectDifficulty).toBeVisible();
            await expect(questionConfiguratorFixture.btnAddAnswer).toBeVisible();
            await expect(questionConfiguratorFixture.pWarningMessage).toBeVisible();
            await expect(questionConfiguratorFixture.btnReturn).toBeVisible();

            await questionConfiguratorFixture.inputQuizName.fill('Question de test');
            await questionConfiguratorFixture.inputHint.fill('Indice de la question de test');
            await questionConfiguratorFixture.selectDifficulty.selectOption('Facile');

            //Check the warning message
            await expect(questionConfiguratorFixture.pWarningMessage).toContainText(questionConfiguratorFixture.warningMessageContent1);
            await expect(questionConfiguratorFixture.pWarningMessage).toBeVisible();

            await questionConfiguratorFixture.btnAddAnswer.click();
            await (await questionConfiguratorFixture.inputTextAnswer(0)).fill('Réponse 1 - Fausse');
            await questionConfiguratorFixture.btnSelectCorrectAnswer(0).click();
            await questionConfiguratorFixture.btnAddAnswer.click();
            await (await questionConfiguratorFixture.inputTextAnswer(1)).fill('Réponse 2 - Correcte');
            await questionConfiguratorFixture.btnSelectCorrectAnswer(1).click();

            // retourner au quiz
            await questionConfiguratorFixture.btnReturn.click();
        });

        await test.step('Check error message for empty question 1', async () => {
            const buttonEnregistrer =quizCreationConfiguratorFixture.buttonEnregistrer;
            await expect(buttonEnregistrer).toBeVisible();
            await buttonEnregistrer.click();

            const messageErreur = quizCreationConfiguratorFixture.warningMessage;
            await expect(messageErreur).toContainText(quizCreationConfiguratorFixture.getQuestionXIncomplete(1));
        });
        await test.step('Remove empty question', async () => {
            const buttonSupprimerQuestion1 =
                quizCreationConfiguratorFixture.getButtonSupprimerQuestionX(1);
            await expect(buttonSupprimerQuestion1).toBeVisible();
            await buttonSupprimerQuestion1.click();
        });
        //add a new empty question
        await test.step('Add a new empty question again', async () => {
            const addQuestionButton = quizCreationConfiguratorFixture.buttonAjouterQuestion;
            await expect(addQuestionButton).toBeVisible();
            await addQuestionButton.click();

            await expect(page).toHaveURL(testUrl + "/question-config");
            const questionConfiguratorFixture = new QuestionConfigurator(page);

            // Check the visibility of the elements
            await expect(questionConfiguratorFixture.inputQuizName).toBeVisible();
            await expect(questionConfiguratorFixture.inputHint).toBeVisible();
            await expect(questionConfiguratorFixture.selectDifficulty).toBeVisible();
            await expect(questionConfiguratorFixture.btnAddAnswer).toBeVisible();
            await expect(questionConfiguratorFixture.pWarningMessage).toBeVisible();
            await expect(questionConfiguratorFixture.btnReturn).toBeVisible();

            // Check the warning message
            await expect(questionConfiguratorFixture.pWarningMessage).toContainText(
                questionConfiguratorFixture.warningMessageContent1
            );
            await questionConfiguratorFixture.btnReturn.click();
        });
        await test.step('Check the warning message again for question 2', async () => {
            const buttonEnregistrer =
                quizCreationConfiguratorFixture.buttonEnregistrer;
            await expect(buttonEnregistrer).toBeVisible();
            await buttonEnregistrer.click();

            const messageErreur = quizCreationConfiguratorFixture.warningMessage;
            await expect(messageErreur).toContainText(
                quizCreationConfiguratorFixture.getQuestionXIncomplete(2)
            );
        });
        await test.step('Remove empty question', async () => {
            const buttonSupprimerQuestion2 =
                quizCreationConfiguratorFixture.getButtonSupprimerQuestionX(2);
            await expect(buttonSupprimerQuestion2).toBeVisible();
            await buttonSupprimerQuestion2.click();
        });

        await test.step('Add a second complete  question ', async () => {
            const addQuestionButton = quizCreationConfiguratorFixture.buttonAjouterQuestion;
            await expect(addQuestionButton).toBeVisible();
            await addQuestionButton.click();

            await expect(page).toHaveURL(testUrl + "/question-config");
            const questionConfiguratorFixture = new QuestionConfigurator(page);

            await expect(questionConfiguratorFixture.inputQuizName).toBeVisible();
            await expect(questionConfiguratorFixture.inputHint).toBeVisible();
            await expect(questionConfiguratorFixture.selectDifficulty).toBeVisible();
            await expect(questionConfiguratorFixture.btnAddAnswer).toBeVisible();
            await expect(questionConfiguratorFixture.pWarningMessage).toBeVisible();
            await expect(questionConfiguratorFixture.btnReturn).toBeVisible();

            await questionConfiguratorFixture.inputQuizName.fill('Question de test');
            await questionConfiguratorFixture.inputHint.fill('Indice de la question de test');
            await questionConfiguratorFixture.selectDifficulty.selectOption('Facile');

            await expect(questionConfiguratorFixture.pWarningMessage).toContainText(
                questionConfiguratorFixture.warningMessageContent1
            );
            await expect(questionConfiguratorFixture.pWarningMessage).toBeVisible();

            await questionConfiguratorFixture.btnAddAnswer.click();
            await ( await questionConfiguratorFixture.inputTextAnswer(0)).fill('Réponse 1 - Fausse');
            await questionConfiguratorFixture.btnSelectCorrectAnswer(0).click();
            await questionConfiguratorFixture.btnAddAnswer.click();
            await (await questionConfiguratorFixture.inputTextAnswer(1)).fill('Réponse 2 - Correcte');
            await questionConfiguratorFixture.btnSelectCorrectAnswer(1).click();

            // retourner au quiz
            await questionConfiguratorFixture.btnReturn.click();
        });

        await test.step('Save the quiz', async () => {
            const buttonEnregistrer = quizCreationConfiguratorFixture.buttonEnregistrer;
            await expect(buttonEnregistrer).toBeVisible();
            await buttonEnregistrer.click();
            await expect(page).toHaveURL(testUrl + '/homepage');
        });
    });
    test('Test play created quiz', async ({ page }) => {
        await page.goto(testUrl);

        const navbarQuizPageFixture = new NavbarQuizPageFixture(page);
        const userProfileSelectionPageFixture = new UserProfileSelectionPageFixture(page);
        const quizList = new QuizListFixture(page);
        const quizPage = new QuizPageFixture(page);

        await expect(navbarQuizPageFixture.whoIsConnected).toHaveText("Admin");

        await navbarQuizPageFixture.gestionProfilsButton.click();
        await expect(page).toHaveURL(testUrl + "/profile-selection");

        await userProfileSelectionPageFixture.getUserConnectButton("Jean", "Lia", "01/06/2025").click();
        await expect(page).toHaveURL(testUrl + "/homepage");
        await expect(navbarQuizPageFixture.whoIsConnected).toHaveText("Lia");

        await quizList.getPlayButton("Quiz de test", "Description du quiz de test").last().click();

        for (let i = 0; i < 2; i++) {
            let question = await quizPage.getQuestion();
            expect(await question.textContent()).toContain("Question de test");

            let hint = await quizPage.getHint();
            expect(await hint.textContent()).toContain("Indice de la question de test");

            let answerButton1 = await quizPage.getAnswerButton("Réponse 1 - Fausse");
            let answerButton2 = await quizPage.getAnswerButton("Réponse 2 - Correcte");

            await expect(answerButton1).toBeVisible();
            await expect(answerButton2).toBeVisible();

            await answerButton2.click();

            let feedbackMessage = await quizPage.getMessage();
            await expect(feedbackMessage).toBeVisible();
            await expect(feedbackMessage).toHaveText("✅ Bravo, bonne réponse !");

            let nextButton = await quizPage.getNextButton();
            await expect(nextButton).toBeVisible();
            await nextButton.click();
        }


        const returnBtn = await quizPage.getReturnButton();
        await returnBtn.click();

        await expect(page).toHaveURL(testUrl + "/homepage");
    });

    test('Test delete created quiz', async ({ page }) => {
        await page.goto(testUrl);

        const navbarQuizPageFixture = new NavbarQuizPageFixture(page);
        const quizListFixture = new QuizListFixture(page);

        await expect(navbarQuizPageFixture.whoIsConnected).toHaveText("Admin");

        await quizListFixture.getDeleteButton("Quiz de test", "Description du quiz de test").last().click();

        const confirmDeleteButton = quizListFixture.getSupprissionConfirmationButton();
        await expect(confirmDeleteButton).toBeVisible();
        await confirmDeleteButton.click();

        await expect(quizListFixture.getQuizCard("Quiz de test", "Description du quiz de test")).not.toBeVisible();
    });
});
