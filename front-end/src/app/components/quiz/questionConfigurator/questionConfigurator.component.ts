import { Component, OnInit } from "@angular/core";
import { Question } from "src/models/question.model";

@Component({
    selector: 'app-question-configurator',
    templateUrl: './questionConfigurator.component.html',
    styleUrls: ['./questionConfigurator.component.css']
})

export class QuestionConfiguratorComponent implements OnInit {
    
    private question: Question = {} as Question;
    constructor() {
    }

    ngOnInit(): void {
        const state = history.state;
        if(state.data) {
            this.question = state.data as Question;
        }       
    }

    public navigateToForm() : void {

    }
}