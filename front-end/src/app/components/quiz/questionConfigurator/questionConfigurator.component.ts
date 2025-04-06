import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { Question } from "src/models/question.model";
import { Quiz } from "src/models/quiz.model";

@Component({
    selector: 'app-question-configurator',
    templateUrl: './questionConfigurator.component.html',
    styleUrls: ['./questionConfigurator.component.css']
})

export class QuestionConfiguratorComponent implements OnInit {
    
    private quiz: Quiz = {} as Quiz;
    private question: Question = {} as Question;
    private router: Router;

    constructor(router: Router) {
        this.router = router;
    }

    ngOnInit(): void {
        const state = history.state;
        if(state.data) {
            this.quiz = state.data.quiz as Quiz;
            this.question = state.data.question as Question;
        }
    }

    public navigateToForm() : void {
        const navigateExtras = {
            state: {
                data: {
                    quiz: this.quiz,
                    question: this.question
                }
            }
        };
        window.history.back();
        this.router.navigate(['/quiz-creation'], navigateExtras);
    }
}