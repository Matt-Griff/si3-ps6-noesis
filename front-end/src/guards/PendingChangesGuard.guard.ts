import { UserCreationConfiguratorComponent } from "src/app/components/user/user-creation-configurator/user-creation-configurator.component";
import { CanDeactivateFn } from "@angular/router";
import { QuizCreationConfigurator } from "src/app/components/quiz/quizConfigurator/quizCreationConfigurator.component";

export const canDeactivateUserCreation: CanDeactivateFn<UserCreationConfiguratorComponent> = (component) => {
    if (component.isFormModified() && !component.isGoingToProfilConfig() && !component.disableGuardFn()) {
    return confirm("Vous avez des modifications non enregistrées. Voulez-vous vraiment quitter cette page ?");
  }
  return true;
};

export const canDeactivateQuizCreation: CanDeactivateFn<QuizCreationConfigurator> = (component) => {
  if (component.isFormModified() && !component.isGoingToQuestionConfig() && !component.disableGuardFn()) {
    return confirm("Vous avez des modifications non enregistrées. Voulez-vous vraiment quitter cette page ?");
  }
  return true;
};