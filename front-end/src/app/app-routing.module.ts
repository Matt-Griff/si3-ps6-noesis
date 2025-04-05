import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { QuizListComponent } from './components/quiz/quizList/quizList.component';
import { quizPage } from './components/quiz-page/quiz-page.component';
import { QuizCreationPage } from './components/quiz/quizCreation/quizCreationPage.component';
import { QuestionConfiguratorComponent } from './components/quiz/questionConfigurator/questionConfigurator.component';

const routes: Routes = [
  {path: '', redirectTo: '/homepage', pathMatch: 'full' },
  {path: 'homepage', component: QuizListComponent},
  {path: 'quizPage', component: quizPage},
  {path: 'quizCreation', component: QuizCreationPage},
  {path: 'question-config', component: QuestionConfiguratorComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
