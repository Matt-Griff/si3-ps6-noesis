import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class UserStatsHistoryFixture extends E2EComponentFixture {
    get header() {
        return this.page.locator('h2').first();
    }

    get historyTableHeader() {
        return this.page.locator('table thead tr');
    }

    get historyTable() {
        return this.page.locator('table tbody');
    }
}