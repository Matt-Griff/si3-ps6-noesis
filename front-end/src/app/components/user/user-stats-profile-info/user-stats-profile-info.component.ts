import { Component, Input, Output, EventEmitter, SimpleChanges } from '@angular/core';
import { User, Gender } from 'src/models/user.model';
import { UserStats } from 'src/models/user-stats.model';
import { UserStatsDisplay } from 'src/models/user-stats.model';
import { ConfigurationProfile, FontSize, ImageSize } from 'src/models/configuration-profile.model';

@Component({
    selector: 'app-user-stats-profile-info',
    templateUrl: './user-stats-profile-info.component.html',
    styleUrls: ['./user-stats-profile-info.component.scss'],
})
export class UserStatsProfileInfoComponent {
  @Input() user: User | null = null;
  @Input() stats: UserStats | null = null;
  @Input() userStats: any;
  public configProfile: ConfigurationProfile = this.getDefaultConfig();
  
  @Output() statsReset = new EventEmitter<void>();

  ngOnChanges(changes: SimpleChanges) {
    if (changes['user']) {
      const user = changes['user'].currentValue as User | null;
      this.configProfile = user?.configurationProfile || this.getDefaultConfig();

      console.log('Configuration Profile:', this.configProfile);
    }
  }

  get displayStats(): UserStatsDisplay {
    return this.stats ? this.transformStats(this.stats) : this.getDefaultStats();
  }

  get displayName(): string {
    return this.user?.firstName + ' ' + this.user?.surname || 'Utilisateur';
  }

  get displayGender(): string {
    switch(this.user?.gender) {
      case Gender.Male: return 'Homme';
      case Gender.Female: return 'Femme';
      default: return 'Non spécifié';
    }
  }

get displayBirthDate(): string {
  if (!this.user?.dateOfBirth) return 'Non spécifiée';
  const date = new Date(this.user.dateOfBirth);
  return isNaN(date.getTime()) ? 'Non spécifiée' : date.toLocaleDateString('fr-FR');
}

  private transformStats(stats: UserStats): UserStatsDisplay {
    return {
      overall: {
        totalQuestions: stats.totalQuestions,
        correctAnswers: stats.correctAnswers,
        accuracy: stats.totalQuestions > 0 
          ? stats.correctAnswers / stats.totalQuestions 
          : 0,
        averageTime: stats.averageTime || 0,
        gamesPlayed: stats.gamesPlayed
      }
    };
  }
    

  private getDefaultStats(): UserStatsDisplay {
    return {
      overall: {
        totalQuestions: 0,
        correctAnswers: 0,
        accuracy: 0,
        averageTime: 0,
        gamesPlayed: 0
      }
    };
  }

  private getDefaultUser(): User {
    return {
      id: 0,
      firstName: '',
      surname: '',
      gender: Gender.Male,
      dateOfBirth: new Date(),
      profilePicture: './assets/default-profile.png',
      // disorders: [],
      configurationProfile: this.getDefaultConfig()
    };
  }

  private getDefaultConfig(): ConfigurationProfile {
    return {
      fontSize: FontSize.Medium,
      imageSize: ImageSize.Medium,
      hintAfterXSeconds: 10,
      interactionReminderAfterXSeconds: 15,
      RemoveAnswerAfterXFails: 3,
      skipToNextQuestionAfterXFails: 3,
      confirmationBeforeValidation: false,
      maximumOfAnswersPerQuestion: 4
    };
  }

  resetStats(): void {
    this.statsReset.emit();
  }
}