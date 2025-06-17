import { test, expect} from '@playwright/test';
import { profilesUrl } from 'e2e/e2e.config';
import { UserConfigurationFixture } from 'src/app/components/user/user-configuration-profile/user-configuration-profile.fixture';
import { UserProfileSelectionPageFixture } from 'src/app/components/user/user-profile-selection-page/user-profile-selection-page.fixture';

test.describe('Configure', ()=>{
    test('Configurate a profil successfully', async ({page}) =>{
        await page.goto(profilesUrl);
        //fixtures
        const userProfileSelectionFixture = new UserProfileSelectionPageFixture(page);
        const userConfigurationFixture = new UserConfigurationFixture(page);

        //liste des variables correspondant aux nouvelles valeurs des champs qu'on comparera
        let tempsAffichageIndice: number;

        let rappelInteraction: number;
        let switchValRappelInteraction: boolean;

        let supressionReponses: number;
        let switchValSupressionReponses: boolean;

        let skipQuestion: number;
        let switchValSkipQuestion: boolean;

        let switchValModaleConfirmation: boolean;

        let nbReponsesMax: number;

        let taillePolice: string;
        let tailleImages: string;


        await test.step('Click on the user profile', async() => {
            const proflieButton = userProfileSelectionFixture.getUserModifyButton("Zhao", "Xin", "24/06/2018");
            await expect(proflieButton).toBeVisible();
            await proflieButton.click();
        });

        await test.step('Modify all items from the form', async ()=> {
            page.pause();
            const inputTempsAffichageIndice = userConfigurationFixture.inputTempsAffichageIndice;
            await expect(inputTempsAffichageIndice).toBeVisible();
            await inputTempsAffichageIndice.fill('0');
            tempsAffichageIndice = parseInt(await inputTempsAffichageIndice.inputValue());

            //on check le switch est bien visible puis on clique dessus
            const switchRappelInteraction = userConfigurationFixture.switchRappelInteraction;
            await expect(switchRappelInteraction).toBeVisible();
            await switchRappelInteraction.click();
            await switchRappelInteraction.click();
            switchValRappelInteraction = await switchRappelInteraction.isChecked();

            const inputRappelInteraction = userConfigurationFixture.inputRappelInteraction;
            await expect(inputRappelInteraction).toBeVisible();
            await inputRappelInteraction.fill('5');
            rappelInteraction = parseInt(await inputRappelInteraction.inputValue());

            const switchSupressionReponses = userConfigurationFixture.switchSupressionReponses;
            await expect(switchSupressionReponses).toBeVisible();
            await switchSupressionReponses.click();
            await switchSupressionReponses.click();
            switchValSupressionReponses = await switchSupressionReponses.isChecked();

            const inputSupressionReponses = userConfigurationFixture.inputSupressionReponses;
            await expect(inputSupressionReponses).toBeVisible();
            await inputSupressionReponses.fill('1');
            supressionReponses = parseInt(await inputSupressionReponses.inputValue());

            const switchSkipQuestion = userConfigurationFixture.switchSkipQuestion;
            await expect(switchSkipQuestion).toBeVisible();
            await switchSkipQuestion.click();
            await switchSkipQuestion.click();
            switchValSkipQuestion = await switchSkipQuestion.isChecked();

            const inputSkipQuestion = userConfigurationFixture.inputSkipQuestion;
            await expect(inputSkipQuestion).toBeVisible();
            await inputSkipQuestion.fill('5');
            skipQuestion = parseInt(await inputSkipQuestion.inputValue());

            const switchModaleConfirmation = userConfigurationFixture.switchModaleConfirmation;
            await expect(switchModaleConfirmation).toBeVisible();
            await switchModaleConfirmation.click();
            await switchModaleConfirmation.click();
            switchValModaleConfirmation = await switchModaleConfirmation.isChecked();

            const inputNbReponsesMax = userConfigurationFixture.inputNbReponsesMax;
            await expect(inputNbReponsesMax).toBeVisible();
            await inputNbReponsesMax.fill('2');
            nbReponsesMax = parseInt(await inputNbReponsesMax.inputValue());

            //on scroll jusqu'a la fin de la page
            await page.evaluate(() => {
                window.scrollTo(0, document.body.scrollHeight);
            });

            const inputTaillePolice = userConfigurationFixture.selectTaillePolice;
            await expect(inputTaillePolice).toBeVisible();
            await inputTaillePolice.selectOption('Small');
            taillePolice = await inputTaillePolice.inputValue();

            const inputTailleImages = userConfigurationFixture.selectTailleImages;
            await expect(inputTailleImages).toBeVisible();
            await inputTailleImages.selectOption('Large');
            tailleImages = await inputTailleImages.inputValue();

            const sauvegarder = userConfigurationFixture.buttonSauvegarder;
            await expect(sauvegarder).toBeVisible();
            await sauvegarder.click();

        });

        await test.step('Go back to the profile selection page', async () => {
            //on scroll tout en haut de la page
            await page.evaluate(() => {
                window.scrollTo(0, 0);
            });
            const retour = userConfigurationFixture.buttonRetour;
            await expect(retour).toBeVisible();
            await retour.click();


        });
        await test.step('Go back to the user configuration', async () => {
            const proflieButton = userProfileSelectionFixture.getUserModifyButton("Zhao", "Xin", "24/06/2018");
            await expect(proflieButton).toBeVisible();
            await proflieButton.click();
        });
        await test.step('Check that the values are correctly saved', async () => {
            const inputTempsAffichageIndice = userConfigurationFixture.inputTempsAffichageIndice;
            await expect(inputTempsAffichageIndice).toBeVisible();
            expect(parseInt(await inputTempsAffichageIndice.inputValue())).toEqual(tempsAffichageIndice);

            const switchRappelInteraction = userConfigurationFixture.switchRappelInteraction;
            await expect(switchRappelInteraction).toBeVisible();
            expect(await switchRappelInteraction.isChecked()).toEqual(switchValRappelInteraction);

            const inputRappelInteraction = userConfigurationFixture.inputRappelInteraction;
            await expect(inputRappelInteraction).toBeVisible();
            expect(parseInt(await inputRappelInteraction.inputValue())).toEqual(rappelInteraction);

            const switchSupressionReponses = userConfigurationFixture.switchSupressionReponses;
            await expect(switchSupressionReponses).toBeVisible();
            expect(await switchSupressionReponses.isChecked()).toEqual(switchValSupressionReponses);

            const inputSupressionReponses = userConfigurationFixture.inputSupressionReponses;
            await expect(inputSupressionReponses).toBeVisible();
            expect(parseInt(await inputSupressionReponses.inputValue())).toEqual(supressionReponses);

            const switchSkipQuestion = userConfigurationFixture.switchSkipQuestion;
            await expect(switchSkipQuestion).toBeVisible();
            expect(await switchSkipQuestion.isChecked()).toEqual(switchValSkipQuestion);

            const inputSkipQuestion = userConfigurationFixture.inputSkipQuestion;
            await expect(inputSkipQuestion).toBeVisible();
            expect(parseInt(await inputSkipQuestion.inputValue())).toEqual(skipQuestion);

            const switchModaleConfirmation = userConfigurationFixture.switchModaleConfirmation;
            await expect(switchModaleConfirmation).toBeVisible();
            expect(await switchModaleConfirmation.isChecked()).toEqual(switchValModaleConfirmation);

            const inputNbReponsesMax = userConfigurationFixture.inputNbReponsesMax;
            await expect(inputNbReponsesMax).toBeVisible();
            expect(parseInt(await inputNbReponsesMax.inputValue())).toEqual(nbReponsesMax);

            const taillePoliceSelect = userConfigurationFixture.selectTaillePolice;
            await expect(taillePoliceSelect).toBeVisible();
            expect(await taillePoliceSelect.inputValue()).toEqual(taillePolice);

            const tailleImagesSelect = userConfigurationFixture.selectTailleImages;
            await expect(tailleImagesSelect).toBeVisible();
            expect(await tailleImagesSelect.inputValue()).toEqual(tailleImages);
        });
    })
})