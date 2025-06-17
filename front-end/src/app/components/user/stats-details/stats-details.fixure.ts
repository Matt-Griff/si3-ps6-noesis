import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class StatsDetailsFixture extends E2EComponentFixture {
    get title() {
        return this.page.$$('app-stats-details h3');
    }

    get table() {
        return this.page.$$('app-stats-details table');
    }

    get tableRows() {
        return this.page.$$('app-stats-details table tr');
    }

    get tableHeaders() {
        return this.page.$$('app-stats-details table th');
    }

    get tableData() {
        return this.page.$$('app-stats-details table td');
    }
}