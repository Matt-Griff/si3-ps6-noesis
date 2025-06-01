import { Injectable } from '@angular/core';
import { Quiz } from 'src/models/quiz.model';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, forkJoin, map, of, switchMap } from 'rxjs';
import { serverUrl } from 'src/config/server.config';
import { Answer, Question } from 'src/models/question.model';


@Injectable({
  providedIn: 'root'
})
export class QuizService {
  /*
   * The list of quizzes.
   * The list is retrieved from the mock data.
   */

  private serverUrl = serverUrl + '/quizzes';
  // Initialize quizzes with mock data (QUIZ_LIST).

  // Observable containing the list of quizzes, initialized with an empty array.
  // Add '$' at the end of the variable name to indicate that it is an Observable.
  public quizzes$: BehaviorSubject<Quiz[]> = new BehaviorSubject<Quiz[]>([]);
  private quizzes: Quiz[] = [];


  /* The service's constructor.
   * The constructor may take service dependencies as parameters,
   * like HttpClient here, which will allow fetching data from a server.
   */
  constructor(private http: HttpClient) {
    this.retrieveQuizzes();
  }

  
retrieveQuizzes(): void {
  this.http.get<Quiz[]>(this.serverUrl).subscribe((quizList) => {
    const quizRequests = quizList.map((quiz) =>
      this.http.get<Question[]>(`${this.serverUrl}/${quiz.id}/questions`).pipe(
        // Pour chaque question récupérée, on charge ses réponses
        switchMap((questions) => {
          const answerRequests = questions.map((question) =>
            this.http.get<Answer[]>(
              `${this.serverUrl}/${quiz.id}/questions/${question.id}/answers`
            ).pipe(
              map((answers) => {
                question.answers = answers;
                return question;
              })
            )
          );
          return forkJoin(answerRequests).pipe(
            map((questionsWithAnswers) => {
              quiz.questions = questionsWithAnswers;
              return quiz;
            })
          );
        })
      )
    );

    // Une fois que tous les quizzes sont complètement remplis
    forkJoin(quizRequests).subscribe((quizzesWithQuestions) => {
      this.quizzes = quizzesWithQuestions;
      this.quizzes$.next(this.quizzes);
      console.log('✅ Quizzes fully loaded with questions and answers:', this.quizzes);
    });
  });
}
  
  
  addQuiz(quiz: Quiz): void {
    this.quizzes.push(quiz);
    this.quizzes$.next(this.quizzes);
  
    const { questions, ...quizMetadata } = quiz;
  
    this.http.post<Omit<Quiz, 'questions'>>(this.serverUrl, quizMetadata)
      .subscribe((quizPushed) => {

        const id = quizPushed.id;
        
        for (let i = 0; i < quiz.questions.length; i++) {
          let question = quiz.questions[i];
          const { answers, ...questionMetadata } = question;
          const dataToSend = { ...questionMetadata, quizId: "" + id };
          this.http.post<Omit<Question, 'answers'>>(this.serverUrl + '/' + id + '/questions', dataToSend)
            .subscribe((questionPushed) => { 
              const questionId = questionPushed.id;
              for (let j = 0; j < question.answers.length; j++) {
                let answer = question.answers[j];
                const dataToSend = { ...answer, questionId: "" + questionId };
                this.http.post<Answer>(this.serverUrl + '/' + id + '/questions/' + questionId + '/answers', dataToSend).subscribe(() => {
                  console.log('Answer pushed:', answer);
                });
              }
            });      
        }
      });
  }

  getLastId(): number {
    let maxId = 0;
    this.quizzes.forEach(quiz => {
      const quizId = parseInt(quiz.id);
      if (quizId > maxId) {
        maxId = quizId;
      }
    });
    return maxId;
  }

  getLastQuestionId(quiz: Quiz): number {
    let maxId = 0;
    quiz.questions.forEach(question => {
      const questionId = parseInt(question.id);
      if (questionId > maxId) {
        maxId = questionId;
      }
    });
    return maxId;
  }

  
  deleteQuiz(quizId: string): void {
    this.http.delete(this.serverUrl + '/' + quizId).subscribe(() => {
      console.log('Quiz deleted:', quizId);
    });

    let questions = this.quizzes.find(quiz => quiz.id == quizId)?.questions;
    if (questions) {
      questions.forEach(question => {
        this.http.delete(this.serverUrl + '/' + quizId + '/questions/' + question.id).subscribe(() => {
          console.log('Question deleted:', question.id);
        });
        let answers = question.answers;
        if (answers) {
          answers.forEach(answer => {
            this.http.delete(this.serverUrl + '/' + quizId + '/questions/' + question.id + '/answers/' + answer.id).subscribe(() => {
              console.log('Answer deleted:', answer.id);
            });
          });
        }
      });
    }

    this.quizzes = this.quizzes.filter(quiz => quiz.id !== quizId);
    this.quizzes$.next(this.quizzes);
  }


updateQuiz(quiz: Quiz): Observable<any> {
  const { questions, ...quizMetadata } = quiz;
  const quizId = quiz.id;

  // PUT request for quiz metadata
  const updateQuiz$ = this.http.put<Quiz>(`${this.serverUrl}/${quizId}`, quizMetadata);

  // Create an array of observables for updating questions and answers
  const questionAndAnswerUpdates: Observable<any>[] = [];

  for (const question of quiz.questions) {
    const { answers, ...questionMetadata } = question;

    // PUT request for the question
    questionMetadata.selectedOptionId = String(questionMetadata.selectedOptionId);
    
    const updateQuestion$ = this.http.put<Question>(
      `${this.serverUrl}/${quizId}/questions/${question.id}`,
      questionMetadata
    );
    questionAndAnswerUpdates.push(updateQuestion$);

    // PUT requests for each answer
    for (const answer of question.answers) {
      const updateAnswer$ = this.http.put<Answer>(
        `${this.serverUrl}/${quizId}/questions/${question.id}/answers/${answer.id}`,
        answer
      );
      questionAndAnswerUpdates.push(updateAnswer$);
    }
  }

  // Combine all requests into one observable
  return forkJoin([
    updateQuiz$,
    ...questionAndAnswerUpdates
  ]);
}

  getQuizById(id: string): Observable<Quiz> {
    return this.http.get<Quiz>(`${this.serverUrl}/${id}`);
  }

  getAllQuizzes(): Quiz[] {
    return this.quizzes;
  }

  resetQuiz(quizId: string): void {
    const quiz = this.quizzes.find(q => q.id === quizId);
    if (!quiz) return;

    quiz.questions.forEach(question => {
      question.answered = false;
      question.numberOfErrors = 0;
      question.answerChecked = false;
      question.selectedOptionId = undefined;
      question.showValidationButton = false;
      question.showNextButton = false;
      question.message = '';
      question.answers.forEach(answer => {
        answer.hidden = false;
      });
    });

    this.updateQuiz(quiz).subscribe(() => {
      console.log('Quiz reset successfully:', quizId);
    });
  }

  getQuestionsByQuizId(quizId: number): Observable<Question[]> {
    return this.http.get<Question[]>(`${this.serverUrl}/${quizId}/questions`).pipe(
      map(questions => {
        return questions.map(question => {
          return {
            ...question,
            answers: question.answers || []
          };
        });
      })
    );
  }
}