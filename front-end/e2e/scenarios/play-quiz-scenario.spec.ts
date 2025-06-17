import { getPlatform } from '@angular/core';
import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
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
        if (await page.locator('.feedback-answer').isVisible()) {
            await page.waitForSelector('.question-quiz', { state: 'visible', timeout: 5000 });
            if (await page.locator('.quiz-finished-buttons').isVisible()){
                break;
            }
            
        } 
        if (await page.locator('.next-btn').isVisible()) {
            await page.locator('.next-btn').click();
            if (await page.locator('.quiz-finished-buttons').isVisible()){
                break;
            }
        }
      
        await page.waitForSelector('.question-quiz', { state: 'visible', timeout: 5000 });
    }

    await expect(page.locator('.quiz-finished-buttons')).toBeVisible();
});

