import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class UserProfileSelectionPageFixture extends E2EComponentFixture {
    getUserCard(userName: string, userSurname: string, userBirthdate: string) {
        return this.page.locator(`div.user-profile-card:has-text("${userName}"):has-text("${userSurname}"):has-text("${userBirthdate}")`);
    }

    getUserConnectButton(userName: string, userSurname: string, userBirthdate: string) {
        return this.getUserCard(userName, userSurname, userBirthdate).locator('button:has-text("Connexion")');
    }

    getUserStatsButton(userName: string, userSurname: string, userBirthdate: string) {
        return this.getUserCard(userName, userSurname, userBirthdate).locator('button:has-text("Statistiques")');
    }
    
    getUserModifyButton(userName: string, userSurname: string, userBirthdate: string) {
        return this.getUserCard(userName, userSurname, userBirthdate).locator('button:has-text("Modifier")');
    }

    getUserDeleteButton(userName: string, userSurname: string, userBirthdate: string) {
        return this.getUserCard(userName, userSurname, userBirthdate).locator('button:has-text("Supprimer")');
    }
    
}