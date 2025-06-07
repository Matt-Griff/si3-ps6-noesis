import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { QuizListComponent } from './components/quiz/quizList/quizList.component';
import { quizPage } from './components/quiz/quiz-page/quiz-page.component';
import { QuizCreationPage } from './components/quiz/quizCreation/quizCreationPage.component';
import { QuestionConfiguratorComponent } from './components/quiz/questionConfigurator/questionConfigurator.component';
import { QuizPage2 } from './components/quiz/quiz-page-2/quiz-page-2.component';
import { UserStatsPageComponent } from './components/user/user-stats-page/user-stats-page.component';
import { ConfigurationProfilePageComponent } from './components/user/configuration-profile-page/configuration-profile-page.component';
import { UserProfileSelectionPageComponent } from './components/user/user-profile-selection-page/user-profile-selection-page.component';
import { UserStatsHistoryComponent } from './components/user/user-stats-history/user-stats-history.component';
import { StatsDetailsComponent } from './components/user/stats-details/stats-details.component';
import { UserCreationPageComponent } from './components/user/user-creation-page/user-creation-page.component';
import { QuizModificatorComponent } from './components/quiz/quiz-modificator/quiz-modificator.component';
import { HomepageComponent } from './components/homepage/homepage.component';
import { canDeactivateQuizCreation, canDeactivateUserCreation } from 'src/guards/PendingChangesGuard.guard';
import { UserCreationConfiguratorComponent } from './components/user/user-creation-configurator/user-creation-configurator.component';

const routes: Routes = [
  {path: '', redirectTo: '/homepage', pathMatch: 'full' },
  {path: 'homepage', component: HomepageComponent},
  {path: 'quizPage', component: quizPage},
  {path: 'quizPage2', component: QuizPage2},
  {path: 'quizList', component: QuizListComponent},
  {path: 'statistiques/accueilli/:id', component: UserStatsPageComponent},
  {path: 'quizPage/:id', component: quizPage},
  {path: 'quizPage2/:id', component: QuizPage2},
  {path: 'quiz-creation', component: QuizCreationPage, canDeactivate: [canDeactivateQuizCreation]},
  {path: 'question-config', component: QuestionConfiguratorComponent},
  {path: 'profile-configuration/:id', component: ConfigurationProfilePageComponent},
  {path: 'profile-selection', component: UserProfileSelectionPageComponent},
  { path: 'history', component: UserStatsHistoryComponent },
  { path: 'statistiques/accueilli/:userId/quiz/:quizId/attempt/:quizAttemptId', component: StatsDetailsComponent },
  { path: 'stats/:d', component: StatsDetailsComponent },
  { path: 'user-creation', component: UserCreationPageComponent, canDeactivate: [canDeactivateUserCreation] },
  { path: 'quiz-modification', component: QuizModificatorComponent},
  { path: 'quiz-configuration/:id', component: QuizCreationPage},
  { path: '**', redirectTo: '/homepage', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
