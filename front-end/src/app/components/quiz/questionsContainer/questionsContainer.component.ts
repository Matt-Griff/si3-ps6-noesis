import { Component, Input, OnInit } from "@angular/core";
import { Question } from "src/models/question.model";
import { Router } from "@angular/router";
import { Quiz } from "src/models/quiz.model";
import { QuizCreationService } from "src/services/quiz-creation.service";
import { BehaviorSubject } from "rxjs";
import { isQuizVerificationValid } from "src/utils/quiz-verfication";
@Component({
    selector: 'app-questions-container',
    templateUrl: './questionsContainer.component.html',
    styleUrls: ['./questionsContainer.component.css']
})

export class QuestionsContainerComponent implements OnInit {

    @Input()
    public quiz: Quiz = {} as Quiz;
    public questions$: BehaviorSubject<Question[]> = new BehaviorSubject<Question[]>([]);
    public questions: Question[] = [];
    private quizCreationService: QuizCreationService;

    public warningMessage : string = "";

    constructor(public router: Router, quizCreationService: QuizCreationService) {
        this.quizCreationService = quizCreationService;  
    }

    ngOnInit(): void {
        this.questions = this.quiz.questions
        this.questions$.next(this.questions);
        this.questions$.subscribe((questions) => {
            this.questions = questions;
        });
    }

    public addQuestion(): void {
        const newQuestion = this.quizCreationService.createNewQuestion(this.quiz);
        this.questions.push(newQuestion);
        this.questions$.next(this.questions);
        this.quizCreationService.updateQuizQuestions(this.quiz.id, this.questions);

        const newIndex = newQuestion.id;
        this.router.navigate(['/question-config'], {
            state: {quizIndex: this.quiz.id, questionIndex: newIndex}
        });
    }



    public modifyQuestion(id: string): void {
        const question = this.questions.find((question) => question.id === id);
        if (question) {
            this.router.navigate(['/question-config'], {
                state: {quizIndex: this.quiz.id, questionIndex: id}
            });
        }
    }

    public deleteQuestion(id: string): void {
        this.questions = this.questions.filter((question) => question.id !== id);
        this.questions$.next(this.questions);
        this.quizCreationService.updateQuizQuestions(this.quiz.id, this.questions);
    }

    public saveQuiz(): void {
        const validation = isQuizVerificationValid(this.quiz);
        if (!validation.isPassed) {     
            this.warningMessage = validation.message;
            return;       
        }

        if(!this.quizCreationService.isNewQuiz(this.quiz.id)) {   
            this.quizCreationService.updateQuiz(this.quiz);
        }else{
            this.quizCreationService.addQuiz(this.quiz);
        }
        this.router.navigate(['/homepage']);
    }

    public cancelQuiz(): void {
        if(this.quizCreationService.isNewQuiz(this.quiz.id)) {
            this.quizCreationService.deleteQuiz(this.quiz.id);
        }
        this.router.navigate(['/homepage']);       
    }
}