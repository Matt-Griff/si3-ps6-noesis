import { Component, Input, OnInit } from "@angular/core";
import { Question } from "src/models/question.model";

@Component({
    selector: 'app-question',
    templateUrl: './question.component.html',
    styleUrls: ['./question.component.css']
})

export class QuestionComponent implements OnInit {

    @Input() 
    public question?: Question

    @Input()
    public index?: number
    constructor() {
        
    }

    ngOnInit(): void {
        
    }
}