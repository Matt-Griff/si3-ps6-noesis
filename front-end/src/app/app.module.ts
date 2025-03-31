import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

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
    QuestionComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
