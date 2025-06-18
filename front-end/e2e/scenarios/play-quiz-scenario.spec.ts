import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { QuizModificatorFixture} from 'src/app/components/quiz/quiz-modificator/quiz-modificator.fixture';
import { QuizPageFixture } from 'src/app/components/quiz/quiz-page/quiz-page.fixture';
import { QuizListFixture } from 'src/app/components/quiz/quizList/quizList.fixture';

test('Sélection de profil qui va jouer + jeu complet du quiz', async ({ page }) => {
    test.setTimeout(90_000);
    const quizListFixture = new QuizListFixture(page);
    await page.goto(testUrl + '/profile-selection');
    await expect(page.locator('.user-profile-card')).toHaveCount(2);
    await page.locator('.user-profile-card').first().locator('.connect-button').click();
    const geoQuiz = page.locator('.game-component').filter({ hasText: 'La geographie du monde' });
    await expect(geoQuiz).toBeVisible();
    const playBtn = quizListFixture.getPlayButton("La geographie du monde", "Jouer");
    playBtn.click();
    await expect(page.locator('.question-quiz')).toBeVisible();

    while (!(await page.locator('.quiz-finished-container').isVisible()) &&
                    !(await page.locator('.quiz-finished-buttons').isVisible())) {
        let attempt = 0;
        const answers = await page.locator('.answer-btn-quiz:not([disabled])');
        await expect(answers.first()).toBeVisible();

        while (!(await page.locator('.next-btn').isVisible()) &&
                     !(await page.locator('.feedback-answer').isVisible())) {
            if (await page.locator('.quiz-finished-buttons').isVisible()){
                break;
            }
            const stillAnswers = await page.locator('.answer-btn-quiz:not([disabled])');
            const count = await stillAnswers.count();
            if (attempt > count) {
                throw new Error(`Aucun choix valide restant`);
            }

            await stillAnswers.nth(attempt).click();
            const validateBtn = await page.locator('.validate-btn');
            if (await validateBtn.isVisible()) {
                await validateBtn.click();
            }
            
            attempt++;
            await page.waitForTimeout(300);
        }
        if (await page.locator('.feedback-answer').first().isVisible()) {
            if (await page.locator('.quiz-finished-buttons').isVisible()){
                break;
            }
            await page.waitForSelector('.question-quiz', { state: 'visible', timeout: 5000 })
            
        } 
        if (await page.locator('.next-btn').isVisible()) {
            await page.locator('.next-btn').click();
            if (await page.locator('.quiz-finished-buttons').isVisible()){
                break;
            }
        }
      
        if (await page.locator('.quiz-finished-buttons').isVisible()) {
            break;
        }
        await expect(page.locator('.question-quiz')).toBeVisible();
    }

    await expect(page.locator('.quiz-finished-buttons')).toBeVisible();
});




test('La psychologue teste le jeu complet', async ({page}) => {
    test.setTimeout(90_000);
    await page.goto(testUrl);
    const quizModificatorFixture = new QuizModificatorFixture(page);
    const quizPageFixture = new QuizPageFixture(page);
    const testBtn = quizModificatorFixture.getTestPlayButton("La geographie du monde");
    await testBtn.click();
    await expect(page.locator('.question-quiz')).toBeVisible();
    while(!(await page.locator('.quiz-finished-container').first().isVisible())){
        const correctAnswer = quizPageFixture.getCorrectAnswer();
        await correctAnswer.click();
        const nextBtn = quizPageFixture.getNextButton();
        await nextBtn.waitFor({ state: 'visible' });
        await nextBtn.click();
    }
    await expect(page.locator('.quiz-finished-buttons')).toBeVisible();
});




test('Jouer sans la demande de validation', async ({page}) => {
    test.setTimeout(90_000);
    const quizListFixture = new QuizListFixture(page);
    await page.goto(testUrl + '/profile-selection');
    await expect(page.locator('.user-profile-card').first()).toBeVisible();
    await page.locator('.user-profile-card').nth(1).locator('.connect-button').click();
    const geoQuiz = page.locator('.game-component').filter({ hasText: 'La geographie du monde' });
    await expect(geoQuiz).toBeVisible();
    const playBtn = quizListFixture.getPlayButton("La geographie du monde", "Jouer");
    playBtn.click();
    await expect(page.locator('.question-quiz')).toBeVisible();
    while (!(await page.locator('.quiz-finished-container').first().isVisible()) &&
                    !(await page.locator('.quiz-finished-buttons').isVisible())) {
        let attempt = 0;
        const answers = await page.locator('.answer-btn-quiz:not([disabled])');
        await expect(answers.first()).toBeVisible();

        while (!(await page.locator('.next-btn').isVisible()) &&
                     !(await page.locator('.feedback-answer').isVisible())) {
            if (await page.locator('.quiz-finished-buttons').isVisible()){
                break;
            }
            const stillAnswers = await page.locator('.answer-btn-quiz:not([disabled])');
            const count = await stillAnswers.count();
            if (attempt > count) {
                throw new Error(`Aucun choix valide restant`);
            }

            await stillAnswers.nth(attempt).click();
            const validateBtn = await page.locator('.validate-btn');
            if (await validateBtn.isVisible()) {
                await validateBtn.click();
            }
            
            attempt++;
            await page.waitForTimeout(300);
        }
        if (await page.locator('.feedback-answer').isVisible()) {
            if (await page.locator('.quiz-finished-buttons').isVisible()){
                break;
            }
            await page.waitForSelector('.question-quiz', { state: 'visible', timeout: 5000 });
            
        } 
        if (await page.locator('.next-btn').isVisible()) {
            await page.locator('.next-btn').click();
            if (await page.locator('.quiz-finished-buttons').isVisible()){
                break;
            }
        }
      
        if (!(await page.locator('.quiz-finished-buttons').isVisible())) {
            await page.waitForSelector('.question-quiz', { state: 'visible', timeout: 5000 });
        }

    }

    await expect(page.locator('.quiz-finished-buttons')).toBeVisible();

})
