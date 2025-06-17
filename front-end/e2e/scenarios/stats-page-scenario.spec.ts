import { Chart } from "chart.js";
import { testUrl } from "e2e/e2e.config";
import test, { expect } from "playwright/test";
import { NavbarQuizPageFixture } from "src/app/components/navbar-quiz-page/navbar-quiz-page.fixture";
import { StatsDetailsFixture } from "src/app/components/user/stats-details/stats-details.fixure";
import { UserProfileSelectionPageFixture } from "src/app/components/user/user-profile-selection-page/user-profile-selection-page.fixture";
import { UserStatsChartsFixture } from "src/app/components/user/user-stats-charts/user-stats-charts.fixture";
import { UserStatsHistoryFixture } from "src/app/components/user/user-stats-history/user-stats-history.fixture";
import { UserStatsProfileInfoFixture } from "src/app/components/user/user-stats-profile-info/user-stats-profile-info.fixture";

test.describe("Stats page",() => {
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
            expect(page).toHaveURL(new RegExp(`${testUrl}/statistiques/accueilli/\\d+`));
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
            const chart = userStatsChartFixture.chart;
            expect(chart).not.toBeNull();
        });

        await test.step("Check if the history table is displayed", async () => {

            // Header tests
            expect(await userStatsHistoryFixture.header).toBeVisible();
            expect(await userStatsHistoryFixture.header.textContent()).toContain("Historique des parties");

            // Table header tests
            expect(await userStatsHistoryFixture.historyTableHeader).toBeVisible();
            const headers = await userStatsHistoryFixture.historyTableHeader.locator('th').allTextContents();
            expect(headers).toEqual([
                "Quiz",
                "Date",
                "Score",
                "Temps par question",
                "Tentatives moyennes",
                "Questions passées",
                "Indices utilisés",
                "Actions"
            ]);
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
        const userStatsProfileInfoFixture = new UserStatsProfileInfoFixture(page);
        const userStatsHistoryFixture = new UserStatsHistoryFixture(page);
        const statsDetailsFixture = new StatsDetailsFixture(page);

        await page.goto(testUrl);
        await navBarFixture.gestionProfilsButton.click();
        await profileSelectionFixture.getUserConnectButton("Zhao", "Xin", "24/06/2018").click();

        expect(page).toHaveURL(new RegExp(`${testUrl}/statistiques/accueilli/\\d+`));

        


    });
        

});