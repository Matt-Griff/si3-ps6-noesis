import { Component, Input, OnInit } from "@angular/core";
import { Question } from "src/models/question.model";
import { Quiz } from "src/models/quiz.model";

@Component({
    selector: 'app-quiz-creation-configurator',
    templateUrl: './quizCreationConfigurator.component.html',
    styleUrls: ['./quizCreationConfigurator.component.scss']
})

export class QuizCreationConfigurator implements OnInit {

    @Input()
    public quiz: Quiz = {} as Quiz;

    constructor() {
        
    }

    ngOnInit(): void {
            
    }
}