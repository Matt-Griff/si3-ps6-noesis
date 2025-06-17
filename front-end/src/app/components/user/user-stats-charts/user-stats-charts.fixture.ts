import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class UserStatsChartsFixture extends E2EComponentFixture {
    get chartCanvas() {
        return this.page.locator("canvas#performanceChart");
    }

    get chart() {
        return this.page.evaluate(() => {
            const canvas = document.querySelector("canvas#performanceChart");
            return canvas ? (canvas as HTMLCanvasElement).getContext("2d") : null;
        });
    }

    get chartsSelectors() {
        return this.page.locator('div.filters label select');
    }

    get chartMultiSelect() {
        return this.page.locator('div.filters label angular2-multiselect');
    }
}