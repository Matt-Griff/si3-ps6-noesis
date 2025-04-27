import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { QUIZ_LIST } from "src/mocks/quiz.mock";
import { Difficulty, Question } from "src/models/question.model";
import { Quiz } from "src/models/quiz.model";
import { QuizService } from "./quiz-service.service";

@Injectable({
    providedIn: 'root'
})

export class QuizCreationService {

    private quizList: Quiz[] = QUIZ_LIST;
    public quizList$$: BehaviorSubject<Quiz[]> = new BehaviorSubject<Quiz[]>([]);
    private quizService: QuizService;

    constructor(private http: HttpClient, quizService: QuizService) {
        this.quizList$$.next(this.quizList);
        this.quizService = quizService;
    }

    public createNewQuiz(): Quiz {
        const newQuiz: Quiz = {
            id: this.getNewQuizId(),
            name: "default name",
            theme: "default theme",
            description: "default description",
            withImage: false,
            questions: []
        }
        return newQuiz;
    }

    public addQuiz(quiz: Quiz): void {
        this.quizService.addQuiz(quiz);
        const updatedQuizList = this.quizList$$.getValue().concat(quiz);
        this.quizList$$.next(updatedQuizList);
        this.quizList = updatedQuizList;
    }

    public createNewQuestion(quiz: Quiz): Question {
        return {
            id: this.getNewQuestionId(quiz),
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
        this.quizList = updatedQuizList;
        this.quizService.addQuiz(updatedQuiz);
    }

    private getNewQuizId(): string {
        const newId = this.quizList$$.getValue().length > 0 ? Math.max(...this.quizList$$.getValue().map(q => parseInt(q.id))) + 1 : null;
        return newId ? newId.toString() : "1";
    }

    private getNewQuestionId(quiz: Quiz): string {
        const newQuestionId = quiz.questions.length > 0 ? Math.max(...quiz.questions.map(q => parseInt(q.id))) + 1 : null;
        return newQuestionId ? newQuestionId.toString() : "1";
    }
}
