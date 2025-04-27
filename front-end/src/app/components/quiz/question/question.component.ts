import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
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

    @Output()
    public modifyButtonClick: EventEmitter<string> = new EventEmitter<string>();

    @Output()
    public deleteButtonClick: EventEmitter<string> = new EventEmitter<string>();

    constructor() {
        
    }

    ngOnInit(): void {

    }

    public modifyQuestion(): void {
        this.modifyButtonClick.emit(this.question?.id);
    }

    public deleteQuestion(): void {
        this.deleteButtonClick.emit(this.question?.id);
    }
}