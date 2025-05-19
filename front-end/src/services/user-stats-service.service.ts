import { Injectable } from '@angular/core';
import { QUIZ_ATTEMPTS } from 'src/mocks/quiz-attempt.mock';
import { QuestionStats } from 'src/models/stats/question-stats.model';
import { QuizAttempt } from 'src/models/stats/quiz-attempt.model';
import { httpOptionsBase, serverUrl } from 'src/configs/server.config';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class UserStatsService {

  private quizAttemptsUrl = serverUrl + '/quizAttempts';
  private quizAttempts: QuizAttempt[] = [];
  private httpOptions = httpOptionsBase;
  constructor(private http: HttpClient) {}



  getQuizAttemptsByUserId(userId: number): QuizAttempt[] {
    let list: QuizAttempt[] = [];
    const urlWithUser = this.quizAttemptsUrl + '/user/'+ userId;
    this.http.get<QuizAttempt[]>(urlWithUser).subscribe(
      res => {
        list = res;
      }
    );
    return list;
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
