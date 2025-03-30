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
import { QuizPage2 } from './components/quiz-page-2/quiz-page-2.component';


@NgModule({
  declarations: [
    AppComponent,
    QuizListComponent,
    NavbarComponent,
    ongletIndice,
    quizPage,
    QuizPage2,
    navbarQuizPage
  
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
