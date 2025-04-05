import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { QUIZ_LIST } from "src/mocks/quiz.mock";
import { Question } from "src/models/question.model";
import { Quiz } from "src/models/quiz.model";

@Injectable({
    providedIn: 'root'
})

export class QuizCreationService {

    public quizList$$: BehaviorSubject<Quiz[]>;

    constructor() {
        this.quizList$$ = new BehaviorSubject<Quiz[]>(QUIZ_LIST);
    }

    public createNewQuiz(): Quiz {
        const newQuiz: Quiz = {
            id: this.getNewQuizId(),
            name: "default name",
            theme: "default theme",
            description: "default description",
            questions: []
        }
        return newQuiz;
    }

    public addQuiz(quiz: Quiz): void {
        this.quizList$$.next([...this.quizList$$.getValue(), quiz]);
    }

    public createNewQuestion(quiz: Quiz): Question {
        return {
            id: this.getNewQuestionId(quiz),
            label: "default question",
            answers: [],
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
}
