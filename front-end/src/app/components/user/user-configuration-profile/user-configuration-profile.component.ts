import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { UserService } from 'src/services/user-service.service';
import { FontSize, ImageSize, ConfigurationProfile } from 'src/models/configuration-profile.model';

@Component({
  selector: 'app-user-configuration-profile',
  templateUrl: './user-configuration-profile.component.html',
  styleUrls: ['./user-configuration-profile.component.scss']
})
export class UserConfigurationProfileComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private userService = inject(UserService);

  formGroup!: FormGroup;

  fontSizes = Object.values(FontSize);
  imageSizes = Object.values(ImageSize);

  ngOnInit(): void {
    const config = this.userService.getCurrentUserConfiguration();
    //valeurs par defaut
    this.formGroup = this.formBuilder.group({
      hintAfterXSeconds: [config.hintAfterXSeconds],
      interactionReminderAfterXSeconds: [config.interactionReminderAfterXSeconds],
      RemoveAnswerAfterXFails: [config.RemoveAnswerAfterXFails],
      skipToNextQuestionAfterXFails: [config.skipToNextQuestionAfterXFails],
      confirmationBeforeValidation: [config.confirmationBeforeValidation],
      fontSize: [config.fontSize],
      imageSize: [config.imageSize],
      maximumOfAnswersPerQuestion: [config.maximumOfAnswersPerQuestion]
    });
  }

  submit(event: Event): void {
    event.preventDefault();
    this.userService.updateCurrentUserConfiguration(this.formGroup.value);
    console.log('log config mise à jour:', this.userService.getDefaultUserConfiguration());
  }

  clear():void{
    localStorage.removeItem('userConfiguration');
    window.location.reload();
  }

  isFormModified(): boolean {
    const currentValues = this.formGroup.value;
    const defaultValues = this.userService.getDefaultUserConfiguration();
    console.log('currentValues:', currentValues);
    console.log('defaultValues:', defaultValues);

    for (const key in currentValues) {
      if (currentValues[key as keyof ConfigurationProfile] !== defaultValues[key as keyof ConfigurationProfile]) {
        return true; 
      }
    }
    return false; 
  }

  goBack(): void {
    window.history.back();
  }

  getFontSize(){
    switch (this.formGroup.value.fontSize) {
      case 'Small':
        return '1em';
      case 'Medium':
        return '2em';
      case 'Large':
        return '3em';
      default:
        return '1em';
    }
  }
}
