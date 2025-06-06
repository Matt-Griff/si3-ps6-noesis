import { UserCreationConfiguratorComponent } from "src/app/components/user/user-creation-configurator/user-creation-configurator.component";
import { CanDeactivateFn } from "@angular/router";

export const canDeactivateUserCreation: CanDeactivateFn<UserCreationConfiguratorComponent> = (component) => {
    if (component.isFormModified()) {
    return confirm("Vous avez des modifications non enregistrées. Voulez-vous vraiment quitter cette page ?");
  }
  return true;
};