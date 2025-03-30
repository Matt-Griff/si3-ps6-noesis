import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { QuizListComponent } from './components/quiz/quizList/quizList.component';
import { quizPage } from './components/quiz-page/quiz-page.component';
import { UserStatsPageComponent } from './user-stats-page/user-stats-page.component';

const routes: Routes = [
  {path: '', redirectTo: '/quizList', pathMatch: 'full' },
  {path: 'quizList', component: QuizListComponent},
  {path: 'quizPage', component: quizPage},
  {path: 'UserStatsPageComponent', component: UserStatsPageComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
