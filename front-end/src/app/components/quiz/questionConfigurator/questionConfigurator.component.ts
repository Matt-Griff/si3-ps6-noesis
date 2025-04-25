import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { Question } from "src/models/question.model";
import { Quiz } from "src/models/quiz.model";
import { QuizCreationService } from "src/services/quiz-creation.service";

@Component({
    selector: 'app-question-configurator',
    templateUrl: './questionConfigurator.component.html',
    styleUrls: ['./questionConfigurator.component.css']
})

export class QuestionConfiguratorComponent implements OnInit {
    
    private quiz: Quiz = {} as Quiz;
    private question: Question = {} as Question;
    private quizCreationService: QuizCreationService;

    constructor(private router: Router, quizCreationService: QuizCreationService) {
        this.quizCreationService = quizCreationService;
    }

    ngOnInit(): void {
        const state = history.state;
        const quizIndex = state.quizIndex;
        const questionIndex = state.questionIndex;
        if (quizIndex && questionIndex) {
            this.quiz = this.quizCreationService.getQuizById(quizIndex) as Quiz;
            this.question = this.quiz.questions.find((question) => question.id === questionIndex) as Question;
        }
    }

    public navigateToForm() : void {
        this.router.navigate(['/quiz-creation'], { state: { quizIndex: this.quiz.id } });
    }
}