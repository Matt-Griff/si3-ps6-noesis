import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class UserStatsProfileInfoFixture extends E2EComponentFixture {
    get displayedName () {
        return this.page.locator('.profile-info p').first();            
    }

    get displayedGender () {
        return this.page.locator('.profile-info p').nth(1);            
    }

    get displayedBirthdate () {
        return this.page.locator('.profile-info p').nth(2);            
    }


}