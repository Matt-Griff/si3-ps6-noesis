import { Component, Input, OnInit } from "@angular/core";
import { Question } from "src/models/question.model";
import { QUIZ_LIST } from "src/mocks/quiz.mock";
import { RouterLink } from "@angular/router";

@Component({
    selector: 'app-questions-container',
    templateUrl: './questionsContainer.component.html',
    styleUrls: ['./questionsContainer.component.css']
})

export class QuestionsContainerComponent implements OnInit {

    @Input()
    public questions: Question[] = [];

    constructor() {
        this.questions = QUIZ_LIST[0].questions; // TODO : Changer apres
    }

    ngOnInit(): void {
        
    }

}