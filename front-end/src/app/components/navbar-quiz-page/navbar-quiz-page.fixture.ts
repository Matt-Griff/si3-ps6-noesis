import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class NavbarQuizPageFixture extends E2EComponentFixture {

    get gestionProfilsButton() {
        return this.page.locator('div.nav-element:has-text("Gestion des profils")');
    }

    get newProfilsButton() {
        return this.page.locator('div.nav-element:has-text("Nouvel acceuilli")');
    }

    get newQuizButton() {
        return this.page.locator('div.nav-element:has-text("Nouveau quiz")');
    }

    get homeButton() {
        return this.page.locator('div.nav-element:has-text("Accueil")');
    }

    get disconnectButton() {
        return this.page.locator('div.nav-element:has-text("Déconnexion")');
    }
    
    get whoIsConnected(){
        return this.page.locator('span.username');
    }
}