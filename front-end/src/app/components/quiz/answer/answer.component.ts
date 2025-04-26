import { Component, Input, OnInit } from "@angular/core";
import { FormControl, FormGroup } from "@angular/forms";
import { Answer } from "src/models/question.model";

@Component({
    selector: "app-answer",
    templateUrl: "./answer.component.html",
    styleUrls: ["./answer.component.css"],
})

export class AnswerComponent implements OnInit {

    @Input()
    public formGroup!: FormGroup;

    @Input()
    public index!: number;

    @Input()
    public answer!: Answer;
    

    ngOnInit(): void {
        console.log(this.answer);
        const controlName: string = 'answer_' + this.index;

        this.formGroup.addControl(controlName, new FormControl(this.answer.text));
        this.formGroup.get(controlName)?.valueChanges.subscribe((value) => {
            this.answer.text = value;
        });
    }

    
}