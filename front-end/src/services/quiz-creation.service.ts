import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, filter, take } from "rxjs";
import { Difficulty, Question, Answer } from "src/models/question.model";
import { Quiz } from "src/models/quiz.model";
import { QuizService } from "./quiz-service.service";

@Injectable({
    providedIn: 'root'
})

export class QuizCreationService {
   

    private quizList: Quiz[] = [];
    public quizList$$: BehaviorSubject<Quiz[]> = new BehaviorSubject<Quiz[]>([]);
    public temporaryQuizzes: Quiz[] = [];
    public temporaryQuizList$$: BehaviorSubject<Quiz[]> = new BehaviorSubject<Quiz[]>([]);

    constructor(private http: HttpClient, private quizService: QuizService) {
        // Attendre que le service ait des quiz avant de les utiliser
        this.quizService = quizService;
        this.quizService.quizzes$
          .pipe(
            filter((quizzes) => quizzes.length > 0),
            take(1)
          )
          .subscribe((quizzes: Quiz[]) => {
            this.quizList = quizzes;
            this.quizList$$.next(quizzes);
          });
    
        // Synchroniser temporaire
        this.temporaryQuizList$$.subscribe((temporaryQuizList) => {
          this.temporaryQuizzes = temporaryQuizList;
        });
      }
      
    public createNewQuiz(): Quiz {
        const newQuiz: Quiz = {
            id: this.getNewQuizId(),
            name: "default name",
            theme: "default theme",
            description: "default description",
            withImage: true,
            questions: [],
            image: "./assets/g.jpg",
        }
        return newQuiz;
    }

    public addTemporaryQuiz(quiz: Quiz): void {
        const updatedLIst = [...this.temporaryQuizList$$.getValue(), quiz];
        this.temporaryQuizList$$.next(updatedLIst);
    }

    public removeTemporaryQuiz(quizId: string): void {
        const updatedList = this.temporaryQuizList$$.getValue().filter(quiz => quiz.id !== quizId);
        this.temporaryQuizList$$.next(updatedList);
    }

    public isTemporaryQuiz(quizId: string): boolean {
        return this.temporaryQuizzes.some(quiz => quiz.id === quizId);
    }

    public addQuiz(quiz: Quiz): void {
        this.quizService.addQuiz(quiz);
    }

    public deleteQuiz(quizId: string): void {
        this.quizService.deleteQuiz(quizId);
    }

    public updateQuiz(quiz: Quiz) {
        this.quizService.updateQuiz(quiz);
    }

    public isNewQuiz(quizId: string): boolean {
        return this.quizList.every(quiz => quiz.id != quizId);
    }

    public createNewQuestion(quiz: Quiz): Question {
        const id = this.getNewQuestionId(quiz);
        return {
            id: id,
            intitule: "default question",
            answers: [],
            message: "",
            answerChecked: false,
            showValidationButton: false,
            showNextButton: false,
            numberOfErrors: 0,
            difficulty: Difficulty.Easy,
            answered: false,
        };
    }
    
    public addQuestion(quiz: Quiz, question: Question): void {
        const updatedQuiz = { ...quiz, questions: [...quiz.questions, question] };
        const updatedQuizList = this.quizList$$.getValue().map(q => q.id === quiz.id ? updatedQuiz : q);
        this.quizList$$.next(updatedQuizList);
    }

    private getNewQuizId(): string {
        const newId = this.quizList$$.getValue().length > 0 ? Math.max(...this.quizList$$.getValue().map(q => parseInt(q.id))) + 1 : null;
        return newId ? newId.toString() : "1";
    }

    private getNewQuestionId(quiz: Quiz): string {
        const newQuestionId = quiz.questions.length > 0 ? Math.max(...quiz.questions.map(q => parseInt(q.id))) + 1 : null;
        return newQuestionId ? newQuestionId.toString() : "1";
    }

    private getNewAnswerId(question: Question): string {
        const newAnswerId = question.answers.length > 0 ? Math.max(...question.answers.map(q => parseInt(q.id))) + 1 : null;
        return newAnswerId ? newAnswerId.toString() : "1";
    }

    public updateQuizQuestions(quizId: string, questions: Question[]): void {
        const quiz = this.quizList.find(q => q.id === quizId);
        if (quiz) {
            quiz.questions = questions;
        }
        this.quizList$$.next(this.quizList);
        localStorage.setItem("questions", JSON.stringify(questions));
    }

    public updateTemporaryQuizQuestion(quizId: string, questions: Question[]): void {
        const quiz = this.temporaryQuizzes.find(q => q.id === quizId);
        if (quiz) {
            quiz.questions = questions;
        }
        this.temporaryQuizList$$.next(this.temporaryQuizzes);
    }

    public getQuizById(quizId: string): Quiz | undefined {
        return this.quizList.find(q => q.id == quizId) || this.temporaryQuizzes.find(q => q.id == quizId);
    }

    public createNewAnswer(question: Question): Answer {
        return {
            id: this.getNewAnswerId(question),
            text: "",
            isCorrect: false,
            hidden: false,
            image: "",
            nbClicked: 0,
        }
    }
}
