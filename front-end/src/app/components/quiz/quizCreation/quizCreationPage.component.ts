import { Component, Input, OnInit } from "@angular/core";
import { Question } from "src/models/question.model";
import { Quiz } from "src/models/quiz.model";
import { QuizCreationService } from "src/services/quiz-creation.service";

@Component({
    selector: 'app-quiz-creation-page',
    templateUrl: './quizCreationPage.component.html',
    styleUrls: ['./quizCreationPage.component.css']
})

export class QuizCreationPage implements OnInit{

    @Input()
    public quiz!: Quiz;
    public questions: Question[] = [];
    private quizCreationService: QuizCreationService;
    
    constructor(quizCreationService: QuizCreationService) {
        this.quizCreationService = quizCreationService;
    }

    ngOnInit(): void {
        const state = history.state
        if(state.data) {
            this.quiz = state.data.quiz as Quiz;
        }
        this.questions = this.quiz.questions;
    }

    public addQuestion(question: Question): void {
        this.quizCreationService.addQuestion(this.quiz, question);
    }

    public setQuizInfos(name: string, theme: string, description: string): void {
        this.quiz.name = name;
        this.quiz.theme = theme;
        this.quiz.description = description;
    }

    public saveQuiz(): void {
        this.quizCreationService.addQuiz(this.quiz);
    }
}