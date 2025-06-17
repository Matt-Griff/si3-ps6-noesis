import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class UserStatsChartsFixture extends E2EComponentFixture {
    get chartCanvas() {
        return this.page.locator("canvas#performanceChart");
    }


    get chartsSelectors() {
        return this.page.locator('div.filters label select');
    }

    get chartMultiSelect() {
        return this.page.locator('div.filters label angular2-multiselect');
    }
}