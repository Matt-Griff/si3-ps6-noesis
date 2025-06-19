import { Chart } from "chart.js";
import { testUrl } from "e2e/e2e.config";
import test, { expect } from "playwright/test";
import { timeout } from "rxjs";
import { NavbarQuizPageFixture } from "src/app/components/navbar-quiz-page/navbar-quiz-page.fixture";
import { QuizPageFixture } from "src/app/components/quiz/quiz-page/quiz-page.fixture";
import { QuizListFixture } from "src/app/components/quiz/quizList/quizList.fixture";
import { StatsDetailsFixture } from "src/app/components/user/stats-details/stats-details.fixure";
import { UserProfileSelectionPageFixture } from "src/app/components/user/user-profile-selection-page/user-profile-selection-page.fixture";
import { UserStatsChartsFixture } from "src/app/components/user/user-stats-charts/user-stats-charts.fixture";
import { UserStatsHistoryFixture } from "src/app/components/user/user-stats-history/user-stats-history.fixture";
import { UserStatsProfileInfoFixture } from "src/app/components/user/user-stats-profile-info/user-stats-profile-info.fixture";

let tableSize = 0;
test.describe("Stats page",() => {
    test.setTimeout(60000); // Set a timeout of 60 seconds for each test
    test("should display the page with all its components", async ({ page }) => {
        await page.goto(testUrl)
        
        const navBarFixture = new NavbarQuizPageFixture(page);
        const profileSelectionFixture = new UserProfileSelectionPageFixture(page);
        const userStatsProfileInfoFixture = new UserStatsProfileInfoFixture(page);
        const userStatsHistoryFixture = new UserStatsHistoryFixture(page);
        const statsDetailsFixture = new StatsDetailsFixture(page);
        
        await test.step("Navigate to user profile selection page", async () => {
            await navBarFixture.gestionProfilsButton.click();
            expect(profileSelectionFixture.getUserCard("Zhao", "Xin", "24/06/2018")).toBeVisible();
            expect(page).toHaveURL(testUrl + "/profile-selection");
        });

        await test.step("Select Xin Zhao's profile", async () => {
            await profileSelectionFixture.getUserStatsButton("Zhao", "Xin", "24/06/2018").click();
            await expect(page.url()).toContain('/statistiques/accueilli/');
        });

        await test.step("Check if profile config is displayed", async () => {
            expect(await userStatsProfileInfoFixture.displayedName).toBeVisible();
            expect(await userStatsProfileInfoFixture.displayedName.textContent()).toContain("Xin Zhao");

            expect(await userStatsProfileInfoFixture.displayedGender).toBeVisible();
            expect(await userStatsProfileInfoFixture.displayedGender.textContent()).toContain("Homme");

            expect(await userStatsProfileInfoFixture.displayedBirthdate).toBeVisible();
            expect(await userStatsProfileInfoFixture.displayedBirthdate.textContent()).toContain("24/06/2018");
        });

        const userStatsChartFixture = new UserStatsChartsFixture(page);

        await test.step("Check if chart is displayed", async () => {
            expect(await userStatsChartFixture.chartCanvas).toBeVisible(); 
        });

        await test.step("Check if chart has data", async () => {
            const datasets = await userStatsChartFixture.chartCanvas.evaluate((canvas: HTMLCanvasElement) => {
                // @ts-ignore
                const chart = window.Chart && window.Chart.getChart ? window.Chart.getChart(canvas) : null;
                return chart?.data?.datasets;
            });
            
            expect(datasets[0].data.length).toBeGreaterThan(0);
        });

        await test.step("Check if the history table is displayed", async () => {

            // Header tests
            expect(await userStatsHistoryFixture.header).toBeVisible();
            expect(await userStatsHistoryFixture.header.textContent()).toContain("Historique des parties");

            // Table header tests
            expect(await userStatsHistoryFixture.historyTableHeader).toBeVisible();
            const headers = await userStatsHistoryFixture.historyTableHeader.locator('th').allTextContents();
            expect(headers).toEqual([
                "Quiz ",
                "Date ",
                "Score ",
                "Temps par question ",
                "Tentatives ",
                "Passées ",
                "Indices ",
                "Actions "
            ]);

            tableSize = await userStatsHistoryFixture.rowsCount;
        });

        await test.step("Check if the details table is displayed", async () => {
            const buttons = await userStatsHistoryFixture.detailsButtons;
            const rowsCount = await userStatsHistoryFixture.rowsCount;
            expect(buttons).toHaveCount(rowsCount);

            const buttonToClick = buttons.nth(0);
            await buttonToClick.click();

            expect(await statsDetailsFixture.title).toBeTruthy();

            expect(page).toHaveURL(new RegExp(`${testUrl}/statistiques/accueilli/\\d+/quiz/\\d+/attempt/\\d+`));
        });

    });

    test("should add stats after a quiz attempt", async ({ page }) => {

        const navBarFixture = new NavbarQuizPageFixture(page);
        const profileSelectionFixture = new UserProfileSelectionPageFixture(page);

        const quizListFixgture = new QuizListFixture(page);
        const quizPageFixture = new QuizPageFixture(page);
        
        const userStatsChartFixture = new UserStatsChartsFixture(page);
        const userStatsHistoryFixture = new UserStatsHistoryFixture(page);
        const statsDetailsFixture = new StatsDetailsFixture(page);

        await page.goto(testUrl);
        await navBarFixture.gestionProfilsButton.click();
        await profileSelectionFixture.getUserConnectButton("Zhao", "Xin", "24/06/2018").click();

        // This test is about testing playability of the game,
        // That's why there ain't no assertions here.
        await test.step("Do the first quiz of the list", async () => {
            const question = "La geographie du monde";
            const description = "Testez vos connaissances sur le monde !";
            await quizListFixgture.getPlayButton(question, description).click();

            await quizPageFixture.getAnswerButton("Paris").click();
            (await quizPageFixture.getValidateButton()).click();
            await quizPageFixture.getNextButton().click();

            for(let i = 0; i < 3; i++) {
                await quizPageFixture.getAnswerButton("Inde").click();
                await (await quizPageFixture.getValidateButton()).click();
            }

            const returnButton = await quizPageFixture.getReturnButton();
            await returnButton.waitForElementState("visible");
            await returnButton.click();
        });

        // After that we can asume that the score will be 50 % in the stats page
        // No hint have been used
        // Date is today
        // Skipped question will be 50 % (1 out of 2)

        await test.step("Check if the stats page has been updated", async () => {
            await navBarFixture.disconnectButton.click();
            await navBarFixture.gestionProfilsButton.click();
            await profileSelectionFixture.getUserStatsButton("Zhao", "Xin", "24/06/2018").click();

            expect(page).toHaveURL(new RegExp(`${testUrl}/statistiques/accueilli/\\d+`));

            const datasets = await userStatsChartFixture.chartCanvas.evaluate((canvas: HTMLCanvasElement) => {
                // @ts-ignore
                const chart = window.Chart && window.Chart.getChart ? window.Chart.getChart(canvas) : null;
                return chart?.data?.datasets;
            });
            
            expect(formatDateDDMMYYYY(datasets[0].data[datasets[0].data.length - 1]["x"])).toBe(formatDateDDMMYYYY(new Date()));
            expect(datasets[0].data[datasets[0].data.length - 1]["y"]).toBe(50);

            expect(await userStatsHistoryFixture.rowsCount).toBeGreaterThan(tableSize);
            expect(await userStatsHistoryFixture.header).toBeVisible();

            expect(await userStatsHistoryFixture.mostRecentAttempt).toBeVisible();
            const mostRecentAttempt = await userStatsHistoryFixture.mostRecentAttempt.locator('td');
            expect(await mostRecentAttempt.nth(0).textContent()).toContain("La geographie du monde"); // Quiz Title
            expect(await mostRecentAttempt.nth(1).textContent()).toContain(formatDateDDMMYYYY(new Date())); // Quiz attempt date
            expect(await mostRecentAttempt.nth(2).textContent()).toContain("50%"); // Quiz score
            // Time is non-testable because we can't control the time it takes to answer the questions
            expect(await mostRecentAttempt.nth(4).textContent()).toContain("2"); // Average attempts on questions
            expect(await mostRecentAttempt.nth(5).textContent()).toContain("50%"); // Skipped questions
            expect(await mostRecentAttempt.nth(6).textContent()).toContain("0%"); // Hints used


            await userStatsHistoryFixture.mostRecentAttempt.locator('button:has-text("Détails")').click();
            expect(page).toHaveURL(new RegExp(`${testUrl}/statistiques/accueilli/\\d+/quiz/\\d+/attempt/\\d+`));

            expect(await statsDetailsFixture.title).toBeTruthy();
            
            expect(await statsDetailsFixture.tableRows).toHaveLength(3);

           
        });

    });
});
        
function formatDateDDMMYYYY(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Les mois commencent à 0
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
}
