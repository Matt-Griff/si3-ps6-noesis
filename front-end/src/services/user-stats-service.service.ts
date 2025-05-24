import { Injectable } from '@angular/core';
import { QUIZ_ATTEMPTS } from 'src/mocks/quiz-attempt.mock';
import { QuestionStats } from 'src/models/stats/question-stats.model';
import { QuizAttempt } from 'src/models/stats/quiz-attempt.model';
import { httpOptionsBase, serverUrl } from 'src/configs/server.config';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class UserStatsService {

  private quizAttemptsUrl = serverUrl + '/quiz-attempts';
  private quizAttempts: QuizAttempt[] = [];
  private httpOptions = httpOptionsBase;
  private _attempts$ = new BehaviorSubject<QuizAttempt[]>([]);
  public attempts$ = this._attempts$.asObservable();

  constructor(private http: HttpClient) {}



  getQuizAttemptsByUserId(userId: number){
  const urlWithUser = this.quizAttemptsUrl + '/user/' + userId;
  console.log('URL:', urlWithUser);
  return this.http.get<QuizAttempt[]>(urlWithUser);
}
fetchQuizAttempts(userId: number) {
    this.http.get<QuizAttempt[]>(`/api/quizAttempts/${userId}`)
      .subscribe(atts => this._attempts$.next(atts));
  }
  
  getQuizAttemptQuestionsByUserId(quizAttemptId: number): QuestionStats[]{
    let list: QuestionStats[]= [];
    const urlWithId = this.quizAttemptsUrl +'/'+quizAttemptId
    this.http.get<QuestionStats[]>(urlWithId).subscribe(
      res=> {
        list = res;
      }
    );
    return list;
  }

  addQuizAttempt(quizAttempt: QuizAttempt): void {
    const urlWithId = this.quizAttemptsUrl+ '/user/' + quizAttempt.userId;
    this.http.post<QuizAttempt>(urlWithId, quizAttempt, this.httpOptions)
    .subscribe();
  }

  deleteQuizAttempts(userId: number): void {
    const urlWithId = this.quizAttemptsUrl + '/user/' + userId
    this.http.delete<QuizAttempt[]>(urlWithId, this.httpOptions)
    .subscribe();
  }

}
