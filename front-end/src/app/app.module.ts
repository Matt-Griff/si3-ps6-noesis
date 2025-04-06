import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { QuizListComponent } from './components/quiz/quizList/quizList.component';
import { HttpClientModule } from '@angular/common/http'; 
import { NavbarComponent } from './components/navbar-quiz-List/navbar-quiz-list.component';
import { ongletIndice } from './components/ongletIndice/ongletIndice.component';
import { quizPage } from './components/quiz-page/quiz-page.component';
import { navbarQuizPage } from './components/navbar-quiz-page/navbar-quiz-page.component';
import { QuizCreationPage } from './components/quiz/quizCreation/quizCreationPage.component';
import { QuizCreationConfigurator } from './components/quiz/quizConfigurator/quizCreationConfigurator.component';
import { QuestionsContainerComponent } from './components/quiz/questionsContainer/questionsContainer.component';
import { QuestionComponent } from './components/quiz/question/question.component';
import { QuizPage2 } from './components/quiz-page-2/quiz-page-2.component';
import { UserStatsPageComponent } from './components/user-stats-page/user-stats-page.component';
import { UserStatsLayoutContainerComponent } from './components/user-stats-layout-container/user-stats-layout-container.component';
import { UserStatsProfileInfoComponent } from './components/user-stats-profile-info/user-stats-profile-info.component';
import { UserStatsChartsComponent } from './components/user-stats-charts/user-stats-charts.component';
import { QuizComponent } from './components/quiz/quiz/quiz.component';
import { UserStatsHistoryComponent } from './components/user-stats-history/user-stats-history.component';
import { UserConfigurationProfileComponent } from './components/user-configuration-profile/user-configuration-profile.component';
import { ConfigurationProfilePageComponent } from './components/configuration-profile-page/configuration-profile-page.component';
import { UserProfileSelectionPageComponent } from './components/user-profile-selection-page/user-profile-selection-page.component';
import { UserProfileCardComponent } from './components/user-profile-card/user-profil-card.component';


@NgModule({
  declarations: [
    AppComponent,
    QuizListComponent,
    NavbarComponent,
    ongletIndice,
    quizPage,
    navbarQuizPage,
    QuizCreationPage,
    QuizCreationConfigurator,
    QuestionsContainerComponent,
    QuestionComponent,
    QuizPage2,
    navbarQuizPage,
    UserStatsPageComponent,
    UserStatsLayoutContainerComponent,
    UserStatsProfileInfoComponent,
    UserStatsChartsComponent,
    UserStatsHistoryComponent,
    UserConfigurationProfileComponent,
    QuizComponent,
    ConfigurationProfilePageComponent,
    UserProfileSelectionPageComponent,
    UserProfileCardComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
