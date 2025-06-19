import { UserConfigurationFixture } from 'src/app/components/user/user-configuration-profile/user-configuration-profile.fixture';
import { UserProfileSelectionPageFixture } from 'src/app/components/user/user-profile-selection-page/user-profile-selection-page.fixture';
import { test, expect, request } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { NavbarQuizPageFixture } from 'src/app/components/navbar-quiz-page/navbar-quiz-page.fixture';
import { QuizPageFixture } from 'src/app/components/quiz/quiz-page/quiz-page.fixture';
import { QuizListFixture } from 'src/app/components/quiz/quizList/quizList.fixture';
import { UserCreationFixture } from 'src/app/components/user/user-creation-configurator/user-creation.fixture';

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

test.describe('Configure', () => {
  test.setTimeout(60000); // Set timeout to 60 seconds
  //liste des variables correspondant aux nouvelles valeurs des champs qu'on comparera
  let tempsAffichageIndice: number;

  let rappelInteraction: number;
  let switchValRappelInteraction: boolean;

  let supressionReponses: number;
  let switchValSupressionReponses: boolean;

  let skipQuestion: number;
  let switchValSkipQuestion: boolean;

  let switchValModaleConfirmation: boolean;

  let nbReponsesMax: number;

  let taillePolice: string;
  let tailleImages: string;

  test('Créer un nouvel accueilli et  le configurer', async ({ page }) => {
    test.setTimeout(90_000);
    await page.goto(testUrl);
    const navbarQuizPageFixture = new NavbarQuizPageFixture(page);
    const newProfileBtn = navbarQuizPageFixture.newProfileButton;
    await expect(newProfileBtn).toBeVisible();
    await newProfileBtn.click();
    await page.fill('input[formcontrolname="surname"]', 'Dupont');
    await page.fill('input[formcontrolname="firstName"]', 'Louis');
    await page.fill('input[formcontrolname="dateOfBirth"]', '1951-04-29');
    await page.fill(
      'input[formcontrolname="profilePictureUrl"]',
      'https://as2.ftcdn.net/v2/jpg/00/37/35/73/1000_F_37357312_6GMQYcwMQwtw0N0s1NZ8bYogUv9buHHq.jpg'
    );
    await page.selectOption('select[formcontrolname="gender"]', 'F');
    const userCreationFixture = new UserCreationFixture(page);
    const configurateBtn = userCreationFixture.getConfigurationButton();
    await configurateBtn.click();
    const configFixture = new UserConfigurationFixture(page);
    await configFixture.inputTempsAffichageIndice.fill('30');

    const interactionToggle = configFixture.switchRappelInteraction;
    if (!(await interactionToggle.isChecked())) {
      await interactionToggle.click();
    }
    await configFixture.inputRappelInteraction.fill('20');

    const removeAnswerToggle = configFixture.switchSupressionReponses;
    if (!(await removeAnswerToggle.isChecked())) {
      await removeAnswerToggle.click();
    }
    await configFixture.inputSupressionReponses.fill('2');

    const skipQuestionToggle = configFixture.switchSkipQuestion;
    if (!(await skipQuestionToggle.isChecked())) {
      await skipQuestionToggle.click();
    }
    await configFixture.inputSupressionReponses.fill('4');

    const confirmationToggle =
      configFixture.switchModaleConfirmation;
    if (
      !await page.locator('#configContainer6 input[type="checkbox"]').isChecked()
    ) {
      await confirmationToggle.click();
    }
    await configFixture.inputNbReponsesMax.fill('3');
    await configFixture.selectTaillePolice.selectOption('Large');
    await configFixture.selectTailleImages.selectOption('Medium');

    const saveButton = configFixture.buttonSauvegarder;
    await expect(saveButton).toBeEnabled();
    await saveButton.click();
    const backButton = configFixture.buttonRetour;
    await expect(backButton).toBeVisible();
    await backButton.click();
    const saveUserButton = userCreationFixture.getSaveUserButton();
    await expect(saveUserButton).toBeVisible();
    await saveUserButton.click();
    await page.goto(testUrl + '/profile-selection');
    const newProfileCard = page
      .locator('.user-profile-card', { hasText: 'Dupont' })
      .filter({ hasText: 'Louis' });
    await expect(newProfileCard).toBeVisible();
    const configButton = newProfileCard.locator('.edit-button');
    await expect(configButton).toBeVisible();
    await configButton.click();
    await expect(confirmationToggle).toBeChecked();

    const fontSizeSelect = page.locator('#fontSize');
    await expect(fontSizeSelect).toHaveValue('Large');
  });

  test('Configurate a profil successfully', async ({ page }) => {
    await page.goto(testUrl + '/profile-selection');
    //fixtures
    const userProfileSelectionFixture = new UserProfileSelectionPageFixture(
      page
    );
    const userConfigurationFixture = new UserConfigurationFixture(page);

    await test.step('Click on the user profile', async () => {
      const proflieButton = userProfileSelectionFixture.getUserModifyButton(
        'Dupont',
        'Louis',
        '29/04/1951'
      );
      await expect(proflieButton).toBeVisible();
      await proflieButton.click();
    });

    await test.step('Modify all items from the form', async () => {
      const inputTempsAffichageIndice =
        userConfigurationFixture.inputTempsAffichageIndice;
      await expect(inputTempsAffichageIndice).toBeVisible();
      await inputTempsAffichageIndice.fill('20');
      tempsAffichageIndice = parseInt(
        await inputTempsAffichageIndice.inputValue()
      );

      //on check le switch est bien visible puis on clique dessus
      const switchRappelInteraction =
        userConfigurationFixture.switchRappelInteraction;
      await expect(switchRappelInteraction).toBeVisible();
      await switchRappelInteraction.click();
      await switchRappelInteraction.click();
      switchValRappelInteraction = await switchRappelInteraction.isChecked();

      const inputRappelInteraction =
        userConfigurationFixture.inputRappelInteraction;
      await expect(inputRappelInteraction).toBeVisible();
      await inputRappelInteraction.fill('20');
      rappelInteraction = parseInt(await inputRappelInteraction.inputValue());

      const switchSupressionReponses =
        userConfigurationFixture.switchSupressionReponses;
      await expect(switchSupressionReponses).toBeVisible();
      await switchSupressionReponses.click();
      await switchSupressionReponses.click();
      switchValSupressionReponses = await switchSupressionReponses.isChecked();

      const inputSupressionReponses =
        userConfigurationFixture.inputSupressionReponses;
      await expect(inputSupressionReponses).toBeVisible();
      await inputSupressionReponses.fill('2');
      supressionReponses = parseInt(await inputSupressionReponses.inputValue());

      const switchSkipQuestion = userConfigurationFixture.switchSkipQuestion;
      await expect(switchSkipQuestion).toBeVisible();
      await switchSkipQuestion.click();
      await switchSkipQuestion.click();
      switchValSkipQuestion = await switchSkipQuestion.isChecked();

      const inputSkipQuestion = userConfigurationFixture.inputSkipQuestion;
      await expect(inputSkipQuestion).toBeVisible();
      await inputSkipQuestion.fill('3');
      skipQuestion = parseInt(await inputSkipQuestion.inputValue());

      const switchModaleConfirmation =
        userConfigurationFixture.switchModaleConfirmation;
      await expect(switchModaleConfirmation).toBeVisible();
      await switchModaleConfirmation.click();
      await switchModaleConfirmation.click();
      switchValModaleConfirmation = await switchModaleConfirmation.isChecked();

      const inputNbReponsesMax = userConfigurationFixture.inputNbReponsesMax;
      await expect(inputNbReponsesMax).toBeVisible();
      await inputNbReponsesMax.fill('2');
      await inputNbReponsesMax.fill('4');
      nbReponsesMax = parseInt(await inputNbReponsesMax.inputValue());

      //on scroll jusqu'a la fin de la page
      await page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight);
      });

      const inputTaillePolice = userConfigurationFixture.selectTaillePolice;
      await expect(inputTaillePolice).toBeVisible();
      await inputTaillePolice.selectOption('Small');
      taillePolice = await inputTaillePolice.inputValue();

      const inputTailleImages = userConfigurationFixture.selectTailleImages;
      await expect(inputTailleImages).toBeVisible();
      await inputTailleImages.selectOption('Large');
      tailleImages = await inputTailleImages.inputValue();

      const sauvegarder = userConfigurationFixture.buttonSauvegarder;
      await expect(sauvegarder).toBeVisible();
      await sauvegarder.click();
    });

    await test.step('Go back to the profile selection page', async () => {
      //on scroll tout en haut de la page
      await page.evaluate(() => {
        window.scrollTo(0, 0);
      });
      const retour = userConfigurationFixture.buttonRetour;
      await expect(retour).toBeVisible();
      await retour.click();
    });
    await test.step('Go back to the user configuration', async () => {
      const proflieButton = userProfileSelectionFixture.getUserModifyButton(
        'Dupont',
        'Louis',
        '29/04/1951'
      );
      await expect(proflieButton).toBeVisible();
      await proflieButton.click();
    });
    await test.step('Check that the values are correctly saved', async () => {
      const inputTempsAffichageIndice =
        userConfigurationFixture.inputTempsAffichageIndice;
      await expect(inputTempsAffichageIndice).toBeVisible();
      expect(parseInt(await inputTempsAffichageIndice.inputValue())).toEqual(
        tempsAffichageIndice
      );

      const switchRappelInteraction =
        userConfigurationFixture.switchRappelInteraction;
      await expect(switchRappelInteraction).toBeVisible();
      expect(await switchRappelInteraction.isChecked()).toEqual(
        switchValRappelInteraction
      );

      const inputRappelInteraction =
        userConfigurationFixture.inputRappelInteraction;
      await expect(inputRappelInteraction).toBeVisible();
      expect(parseInt(await inputRappelInteraction.inputValue())).toEqual(
        rappelInteraction
      );

      const switchSupressionReponses =
        userConfigurationFixture.switchSupressionReponses;
      await expect(switchSupressionReponses).toBeVisible();
      expect(await switchSupressionReponses.isChecked()).toEqual(
        switchValSupressionReponses
      );

      const inputSupressionReponses =
        userConfigurationFixture.inputSupressionReponses;
      await expect(inputSupressionReponses).toBeVisible();
      expect(parseInt(await inputSupressionReponses.inputValue())).toEqual(
        supressionReponses
      );

      const switchSkipQuestion = userConfigurationFixture.switchSkipQuestion;
      await expect(switchSkipQuestion).toBeVisible();
      expect(await switchSkipQuestion.isChecked()).toEqual(
        switchValSkipQuestion
      );

      const inputSkipQuestion = userConfigurationFixture.inputSkipQuestion;
      await expect(inputSkipQuestion).toBeVisible();
      expect(parseInt(await inputSkipQuestion.inputValue())).toEqual(
        skipQuestion
      );

      const switchModaleConfirmation =
        userConfigurationFixture.switchModaleConfirmation;
      await expect(switchModaleConfirmation).toBeVisible();
      expect(await switchModaleConfirmation.isChecked()).toEqual(
        switchValModaleConfirmation
      );

      const inputNbReponsesMax = userConfigurationFixture.inputNbReponsesMax;
      await expect(inputNbReponsesMax).toBeVisible();
      expect(parseInt(await inputNbReponsesMax.inputValue())).toEqual(
        nbReponsesMax
      );

      const taillePoliceSelect = userConfigurationFixture.selectTaillePolice;
      await expect(taillePoliceSelect).toBeVisible();
      expect(await taillePoliceSelect.inputValue()).toEqual(taillePolice);

      const tailleImagesSelect = userConfigurationFixture.selectTailleImages;
      await expect(tailleImagesSelect).toBeVisible();
      expect(await tailleImagesSelect.inputValue()).toEqual(tailleImages);
    });
  });

  test('Test quiz adapt config', async ({ page }) => {
    await page.goto(testUrl);

    const navbarQuizPageFixture = new NavbarQuizPageFixture(page);

    await expect(page).toHaveURL(testUrl + '/homepage');

    await expect(navbarQuizPageFixture.whoIsConnected).toHaveText('Admin');

    // Click on the "Gestion des profils" button
    await navbarQuizPageFixture.gestionProfilsButton.click();
    await expect(page).toHaveURL(testUrl + '/profile-selection');

    // Click on connexion button
    const userProfileSelectionPageFixture = new UserProfileSelectionPageFixture(
      page
    );
    await userProfileSelectionPageFixture
      .getUserConnectButton('Dupont', 'Louis', '29/04/1951')
      .click();

    await expect(page).toHaveURL(testUrl + '/homepage');
    await expect(navbarQuizPageFixture.whoIsConnected).toHaveText('Louis');

    // Click sur le quiz
    const quizList = new QuizListFixture(page);
    await quizList
      .getPlayButton(
        'La geographie du monde',
        'Testez vos connaissances sur le monde !'
      )
      .click();

    // Vérification des configurations du quiz
    const timeStart = new Date().getTime();

    // Vérification de l'URL du quiz
    await expect(page).toHaveURL(
      testUrl + '/quizPage/1747033471424'
    );

    const quizPage = new QuizPageFixture(page);
    await quizPage.getIndice();

    let timeEnd = new Date().getTime();
    expect(timeEnd - timeStart).toBeLessThan(
      tempsAffichageIndice * 1000 + 1000
    );

    await quizPage.getInteractionReminder();
    timeEnd = new Date().getTime();

    expect(timeEnd - timeStart).toBeLessThan(rappelInteraction * 1000 + 1000);

    // Vérification du nombre de réponses
    const numberOfAnswers = await quizPage.getNumberOfAnswers();
    expect(numberOfAnswers).toBeLessThanOrEqual(nbReponsesMax);

    // Vérification du contenu de l'indice
    const hint = await quizPage.getHint();
    expect(await hint.textContent()).toContain('Le nom commence par un P');

    const remInPx = await page.evaluate(() => {
      return parseFloat(getComputedStyle(document.documentElement).fontSize);
    });

    let suivant = await quizPage.getNextButton();
    await expect(suivant).not.toBeVisible();

    let requestBtn = quizPage.getAnswerButton('Paris');

    // Vérification de la taille de la taille des images
    const image = requestBtn.locator('img');
    const imageBox = await image.boundingBox();
    if (imageBox) {
      const width = await requestBtn.evaluate(
        (el) => el.getBoundingClientRect().width
      );
      expect(imageBox.width).toBeGreaterThanOrEqual(
        width * (getImageSizeRatio(tailleImages) - 0.5) - remInPx
      );
    }

    // Vérification de la taille de la police
    const fontSizeInPx = getFontSize(taillePolice);
    const text = await requestBtn.locator('div.caption');
    await expect(text).toHaveCSS(
      'font-size',
      parseFloat(fontSizeInPx) * remInPx + 'px'
    );

    // Clique sur le bouton de réponse
    await expect(requestBtn).toBeVisible();
    await requestBtn.click();

    await (await quizPage.getConfimationButton()).click();

    let msg = await quizPage.getMessage();
    // await expect(msg).toBeVisible();
    // await expect(msg).toHaveText('✅ Bravo, bonne réponse !');

    await expect(suivant).toBeVisible();
    await suivant.click();

    // Question suivante
    suivant = await quizPage.getNextButton();
    await expect(suivant).not.toBeVisible();

    for (let i = 0; i < supressionReponses; i++) {
      await quizPage.getAnswerButton('Inde').click();
      const validateButton = await quizPage.getValidateButton();
      await validateButton.waitForElementState('visible');
      await validateButton.click();
    }

    await expect(requestBtn).not.toBeVisible();
    requestBtn = quizPage.getAnswerButton('Australie');
    await expect(requestBtn).toBeVisible();
    await requestBtn.click();

    await (await quizPage.getConfimationButton()).click();

    await expect(suivant).not.toBeVisible();

    // Vérification du message de confirmation
    msg = await quizPage.getFeedbackAnswer();
    expect(msg).toBeVisible();
    expect(await msg.textContent()).toContain('La réponse était Égypte');

    // Fin du quiz
    const returnBtn = await quizPage.getReturnButton();
    await returnBtn.waitForElementState('visible');
    await returnBtn.click();

    // Vérification homepage
    await expect(page).toHaveURL(testUrl + '/homepage');
  });

  test('Disconnect and suppress the profile', async ({ page }) => {
    await page.goto(testUrl);
    const navbarQuizPageFixture = new NavbarQuizPageFixture(page);
    await expect(page).toHaveURL(testUrl + '/homepage');
  
    // Click on the "Gestion des profils" button
    await navbarQuizPageFixture.gestionProfilsButton.click();
    await expect(page).toHaveURL(testUrl + '/profile-selection');
  
    // Click on the delete button of the profile
    const userProfileSelectionPageFixture = new UserProfileSelectionPageFixture(page);
    const deleteButton = userProfileSelectionPageFixture.getUserDeleteButton(
      'Dupont',
      'Louis',
      '29/04/1951'
    );
    await expect(deleteButton).toBeVisible();
  
    // 🔑 Register the dialog handler BEFORE triggering it
    page.once('dialog', async (dialog) => {
      await dialog.accept();
    });
  
    // Now trigger the dialog
    await deleteButton.click();
  
    // Check that the profile is deleted
    const profileCard = userProfileSelectionPageFixture.getUserCard(
      'Dupont',
      'Louis',
      '29/04/1951'
    );
    await expect(profileCard).not.toBeVisible();
  });
  
});
