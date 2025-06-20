import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { UserService } from 'src/services/user-service.service';
import { FontSize, ImageSize, ConfigurationProfile } from 'src/models/configuration-profile.model';

@Component({
  selector: 'app-user-configuration-profile',
  templateUrl: './user-configuration-profile.component.html',
  styleUrls: ['./user-configuration-profile.component.scss', './user-configuration-profile.scss']
})
export class UserConfigurationProfileComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private userService = inject(UserService);

  formGroup!: FormGroup;

  fontSizes = Object.values(FontSize);
  imageSizes = Object.values(ImageSize);
  previousValues: { [key: string]: number } = {};
  showSaveMessage = false;

  ngOnInit(): void {
    const config = this.userService.getCurrentUserConfiguration();
    //valeurs par defaut
    this.formGroup = this.formBuilder.group({
      RemoveAnswerAfterXFails_enabled: [true],
      interactionReminderAfterXSeconds_enabled: [true],
      skipToNextQuestionAfterXFails_enabled: [true],
      hintAfterXSeconds: [config.hintAfterXSeconds],
      interactionReminderAfterXSeconds: [config.interactionReminderAfterXSeconds],
      RemoveAnswerAfterXFails: [Math.max(1, config.RemoveAnswerAfterXFails)],
      skipToNextQuestionAfterXFails: [Math.max(1, config.skipToNextQuestionAfterXFails)],
      confirmationBeforeValidation: [config.confirmationBeforeValidation],
      fontSize: [config.fontSize],
      imageSize: [config.imageSize],
      maximumOfAnswersPerQuestion: [config.maximumOfAnswersPerQuestion]
    });
    this.formGroup.get('RemoveAnswerAfterXFails')?.valueChanges.subscribe(val => {
    if (val < 1) {
      this.formGroup.get('RemoveAnswerAfterXFails')?.setValue(1, { emitEvent: false });
    }
    }); this.formGroup.get('RemoveAnswerAfterXFails')?.valueChanges.subscribe(val => {
    if (val < 1){
      this.formGroup.get('skipToNextQuestionAfterXFails')?.setValue(1,{ emitEvent: false});
    }
    this.formGroup.valueChanges.subscribe(() => {
      if (this.showSaveMessage) {
        this.showSaveMessage = false;
      }
    });

    });

    const autoCheckDisable = (field: string) => {
    const control = this.formGroup.get(field);
    if (control?.value === 999) {
      this.previousValues[field] = 1; // Valeur par défaut de secours
      this.formGroup.get(`${field}_enabled`)?.setValue(false, { emitEvent: false });
    } else {
      this.previousValues[field] = control?.value;
    }
  };

  autoCheckDisable('RemoveAnswerAfterXFails');
  autoCheckDisable('interactionReminderAfterXSeconds');
  autoCheckDisable('skipToNextQuestionAfterXFails');

  }
  onToggleConfirmationBeforeValidation(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.formGroup.get('confirmationBeforeValidation')?.setValue(input.checked);
  }

  // ngOnDestroy(): void {
  //     if(this.isFormModified()) {
  //       const confirmLeave = confirm('Des modifications non enregistrées ont été apportées. Voulez-vous vraiment quitter ?');
  //       if (!confirmLeave) {
  //         return; 
  //       }
  //     }
  // }

  toggleActivation(field: string, event: Event) {
    const isEnabled = (event.target as HTMLInputElement).checked;
    const control = this.formGroup.get(field);

    this.formGroup.get(`${field}_enabled`)?.setValue(isEnabled);

    if (!isEnabled) {
      // Sauvegarde de la vraie valeur
      this.previousValues[field] = control?.value ?? 0;
      control?.setValue(999); // Valeur fictive pour désactivation
    } else {
      // Restauration de la vraie valeur si disponible
      const prev = this.previousValues[field] ?? 0;
      control?.setValue(prev);
    }
  }




  submit(event: Event): void {
    event.preventDefault();
    this.userService.updateCurrentUserConfiguration(this.formGroup.value);
    console.log('log config mise à jour:', this.userService.getDefaultUserConfiguration());

    // Save in the api if the user already exists in the database

    const userId = this.userService.getCurrentUser()?.id;
    if (userId) {
      console.log('User ID:', userId)
      if(this.userService.isTemporaryUser(userId)){
        console.warn('L\'utilisateur est temporaire, la configuration ne sera pas sauvegardée dans la base de données.');
        return;
      }
      this.userService.updateUserConfiguration(userId, this.formGroup.value);
    } else {
      console.error('Aucun utilisateur connecté.');
    }
    this.showSaveMessage = true;
  }

  clear():void{
    localStorage.removeItem('userConfiguration');
    window.location.reload();
  }

  isFormModified(): boolean {
    const currentValues = this.formGroup.value;
    const defaultValues = this.userService.getCurrentUserConfiguration();

    for (const key in currentValues) {
      if (currentValues[key as keyof ConfigurationProfile] !== defaultValues[key as keyof ConfigurationProfile]) {
        return true; 
      }
    }
    return false; 
  }

  goBack(): void {
    // // Confirmation avant de revenir en arrière
    // if (this.isFormModified()) {
    //   const confirmLeave = confirm('Des modifications ont été apportées. Voulez-vous vraiment revenir en arrière ?');
    //   if (!confirmLeave) {
    //     return; 
    //   }
    // }
    window.history.back();
  }

  getFontSize(){
    switch (this.formGroup.value.fontSize) {
      case 'Small':
        return '1rem';
      case 'Medium':
        return '2rem';
      case 'Large':
        return '3rem';
      default:
        return '1rem';
    }
  }
}
