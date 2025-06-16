import { test, expect} from '@playwright/test';
import { profilesUrl } from 'e2e/e2e.config';
import { UserConfigurationFixture } from 'src/app/components/user/user-configuration-profile/user-configuration-profile.fixture';

test.describe('Configure', ()=>{
    test('Click on switch', async ({page}) =>{
        await page.goto(profilesUrl);

        const userConfigurationFixture = new UserConfigurationFixture(page);

        const switchRappelInteraction = await userConfigurationFixture.switchRappelInteraction;
        console.log(switchRappelInteraction);

        //on check le switch est bien visible puis on clique dessus
        await expect(switchRappelInteraction).toBeVisible();
        await switchRappelInteraction.click();
        await switchRappelInteraction.click();

        

        const inputRappelInteraction = await userConfigurationFixture.inputRappelInteraction;
        console.log(inputRappelInteraction);

        await expect(inputRappelInteraction).toBeVisible();
        await inputRappelInteraction.fill('5');

        //on scroll jusqu'à la fin de la page
        await page.evaluate(() => {
            window.scrollTo(0, document.body.scrollHeight);
        });

        const inputTaillePolice = await userConfigurationFixture.selectTaillePolice;
        //on change en small
        await expect(inputTaillePolice).toBeVisible();
        await inputTaillePolice.selectOption('Small');

        const sauvegarder = userConfigurationFixture.buttonSauvegarder;
        await expect(sauvegarder).toBeVisible();
    })
})