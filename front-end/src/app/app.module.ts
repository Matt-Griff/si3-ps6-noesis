import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { QuizListComponent } from './components/quiz/quizList/quizList.component';
import { HttpClientModule } from '@angular/common/http'; 
import { ongletIndice } from './components/quiz/ongletIndice/ongletIndice.component';
import { quizPage } from './components/quiz/quiz-page/quiz-page.component';
import { NavbarQuizPage } from './components/navbar-quiz-page/navbar-quiz-page.component';
import { QuizCreationPage } from './components/quiz/quizCreation/quizCreationPage.component';
import { QuizCreationConfigurator } from './components/quiz/quizConfigurator/quizCreationConfigurator.component';
import { QuestionsContainerComponent } from './components/quiz/questionsContainer/questionsContainer.component';
import { QuestionComponent } from './components/quiz/question/question.component';
import { QuizPage2 } from './components/quiz/quiz-page-2/quiz-page-2.component';
import { UserStatsPageComponent } from './components/user/user-stats-page/user-stats-page.component';
import { UserStatsLayoutContainerComponent } from './components/user/user-stats-layout-container/user-stats-layout-container.component';
import { UserStatsProfileInfoComponent } from './components/user/user-stats-profile-info/user-stats-profile-info.component';
import { UserStatsChartsComponent } from './components/user/user-stats-charts/user-stats-charts.component';
import { QuizComponent } from './components/quiz/quiz/quiz.component';
import { UserConfigurationProfileComponent } from './components/user/user-configuration-profile/user-configuration-profile.component';
import { ConfigurationProfilePageComponent } from './components/user/configuration-profile-page/configuration-profile-page.component';
import { UserProfileSelectionPageComponent } from './components/user/user-profile-selection-page/user-profile-selection-page.component';
import { UserProfileCardComponent } from './components/user/user-profile-card/user-profil-card.component';
import { InteractionReminderComponent } from './components/quiz/interaction-reminder/interaction-reminder.component';
import { CommonModule, DatePipe, NgOptimizedImage } from '@angular/common';
import { UserStatsHistoryComponent } from './components/user/user-stats-history/user-stats-history.component';
import { StatsDetailsComponent } from './components/user/stats-details/stats-details.component';
import { RouterModule } from '@angular/router';
//import { QuizHistoryDetailsComponent } from './components/user/quiz-history-details/quiz-history-component'
import { QuizPageEndComponent } from "./components/quiz/quiz-page-end/quiz-page-end.component";
import { QuestionConfiguratorComponent } from './components/quiz/questionConfigurator/questionConfigurator.component';
import { AnswerComponent } from './components/quiz/answer/answer.component';
import { UserCreationPageComponent } from './components/user/user-creation-page/user-creation-page.component';
import { UserCreationConfiguratorComponent } from './components/user/user-creation-configurator/user-creation-configurator.component';
import { AngularMultiSelectModule } from 'angular2-multiselect-dropdown';
import { QuizModificatorComponent } from './components/quiz/quiz-modificator/quiz-modificator.component';
import { HomepageComponent } from './components/homepage/homepage.component'; 



@NgModule({
  declarations: [
    AppComponent,
    HomepageComponent,
    QuizListComponent,
    InteractionReminderComponent,
    ongletIndice,
    quizPage,
    NavbarQuizPage,
    QuizCreationPage,
    QuizCreationConfigurator,
    QuestionsContainerComponent,
    QuestionComponent,
    QuestionConfiguratorComponent,
    AnswerComponent,
    QuizPage2,
    UserStatsPageComponent,
    UserStatsLayoutContainerComponent,
    UserStatsProfileInfoComponent,
    UserStatsChartsComponent,
    UserConfigurationProfileComponent,
    QuizComponent,
    ConfigurationProfilePageComponent,
    UserProfileSelectionPageComponent,
    UserProfileCardComponent,
    UserStatsHistoryComponent,
    StatsDetailsComponent,
    UserCreationPageComponent,
    UserCreationConfiguratorComponent,
    QuizModificatorComponent,
    //QuizHistoryDetailsComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule,
    RouterModule,
    HttpClientModule,
    ReactiveFormsModule,
    QuizPageEndComponent,
    AngularMultiSelectModule,
    FormsModule,
    NgOptimizedImage

],

  providers: [DatePipe],
  bootstrap: [AppComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule { }
