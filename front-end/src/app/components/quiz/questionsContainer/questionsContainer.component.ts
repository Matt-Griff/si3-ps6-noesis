import { Component, Input, OnInit } from "@angular/core";
import { Question } from "src/models/question.model";
import { QUIZ_LIST } from "src/mocks/quiz.mock";
import { Router } from "@angular/router";
import { Quiz } from "src/models/quiz.model";
import { QuizCreationService } from "src/services/quiz-creation.service";
@Component({
    selector: 'app-questions-container',
    templateUrl: './questionsContainer.component.html',
    styleUrls: ['./questionsContainer.component.css']
})

export class QuestionsContainerComponent implements OnInit {

    @Input()
    public quiz: Quiz = {} as Quiz;
    public questions: Question[] = [];
    private quizCreationService: QuizCreationService;

    constructor(public router: Router, quizCreationService: QuizCreationService) {
        this.quizCreationService = quizCreationService;  
    }

    ngOnInit(): void {
        this.questions = this.quiz.questions;
    }

    public addQuestion(): void {
        this.questions.push(this.quizCreationService.createNewQuestion(this.quiz));
        this.navigateToQuestionConfig(this.questions[this.questions.length - 1]);
    }

    private navigateToQuestionConfig(question: Question): void {
        const navigateExtras = {
            state: {
                data: question
            }
        };
        this.router.navigate(['/question-config'], navigateExtras);
    }
}