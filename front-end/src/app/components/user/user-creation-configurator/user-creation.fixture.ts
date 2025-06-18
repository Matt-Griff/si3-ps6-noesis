import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class UserCreationFixture extends E2EComponentFixture {
    getConfigurationButton(){
        return this.page.locator('button.navigate-button', { hasText: 'Configurer le profil' });
    }

    getSaveUserButton() {
        return this.page.locator('.save-button');
    }

}