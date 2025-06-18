import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { NavbarQuizPageFixture } from 'src/app/components/navbar-quiz-page/navbar-quiz-page.fixture';
import { UserConfigurationFixture } from 'src/app/components/user/user-configuration-profile/user-configuration.fixture';
import { UserCreationFixture } from 'src/app/components/user/user-creation-configurator/user-creation.fixture';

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
    await page.selectOption('select[formcontrolname="gender"]', 'F');
    await page.fill(
        'input[formcontrolname="profilePictureUrl"]',
        'https://www.google.com/url?sa=i&url=https%3A%2F%2Fstock.adobe.com%2Fsearch%3Fk%3Dold%2Bman&psig=AOvVaw0AzyZtZ4Qn52u-nFtF3rFW&ust=1750249868200000&source=images&cd=vfe&opi=89978449&ved=0CBEQjRxqFwoTCODx7v-6-I0DFQAAAAAdAAAAABAR'
    );
    const userCreationFixture = new UserCreationFixture(page);
    const configurateBtn = userCreationFixture.getConfigurationButton();
    await configurateBtn.click();
    const configFixture = new UserConfigurationFixture(page);
    await configFixture.getHintDelaySlider().fill('30');

    const interactionToggle = configFixture.getInteractionReminderToggle();
    if (!(await interactionToggle.isChecked())) {
        await interactionToggle.click();
    }
    await configFixture.getInteractionReminderSlider().fill('20');

    const removeAnswerToggle = configFixture.getRemoveAnswerToggle();
    if (!(await removeAnswerToggle.isChecked())) {
        await removeAnswerToggle.click();
    }
    await configFixture.getRemoveAnswerSlider().fill('2');

    const skipQuestionToggle = configFixture.getSkipQuestionToggle();
    if (!(await skipQuestionToggle.isChecked())) {
        await skipQuestionToggle.click();
    }
    await configFixture.getSkipQuestionSlider().fill('3');

    const confirmationToggle = configFixture.getConfirmationBeforeValidationToggle();
    if (await page.locator('#configContainer6 input[type="checkbox"]').isChecked()) {
        await confirmationToggle.click(); 
    }
    await configFixture.getMaxAnswersSlider().fill('3');
    await configFixture.getFontSizeSelect().selectOption('Large');
    await configFixture.getImageSizeSelect().selectOption('Medium');

    const saveButton = configFixture.getSaveButton();
    await expect(saveButton).toBeEnabled();
    await saveButton.click();
    const backButton = configFixture.getBackButton();
    await expect(backButton).toBeVisible();
    await backButton.click();
    const saveUserButton = userCreationFixture.getSaveUserButton();
    await expect(saveUserButton).toBeVisible();
    await saveUserButton.click();
    await page.goto(testUrl + '/profile-selection');
    const newProfileCard = page.locator('.user-profile-card', {hasText: 'Dupont',}).filter({ hasText: 'Louis' });
    await expect(newProfileCard).toBeVisible();
    const configButton = newProfileCard.locator('.edit-button'); 
    await expect(configButton).toBeVisible();
    await configButton.click();
    await expect(confirmationToggle).not.toBeChecked();

    const fontSizeSelect = page.locator('#fontSize');
    await expect(fontSizeSelect).toHaveValue('Large');
});
