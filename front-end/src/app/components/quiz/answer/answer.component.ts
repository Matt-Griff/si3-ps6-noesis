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
    public answer!: Answer;
    
    @Input()
    public imgAllowed!: boolean;

    public imagePreview: string = '';

    ngOnInit(): void {
        const controlName: string = 'answer_' + this.answer.id;
        const controlImage: string = 'image_' + this.answer.id;

        this.formGroup.addControl(controlName, new FormControl(this.answer.text));
        this.formGroup.addControl(controlImage, new FormControl(this.answer.image));

        this.formGroup.get(controlName)?.valueChanges.subscribe((value) => {
            this.answer.text = value;
            console.log(this.answer.text);
        });
        
        this.formGroup.get(controlImage)?.valueChanges.subscribe((value) => {
            this.answer.image = value;
            console.log(this.answer.image);
            console.log(this.formGroup.get(controlImage)?.value);
        });


    }

    public onImageChange(id: string) : void {
        const imageControl = this.formGroup.get('image_' + id);
        if(imageControl) {
            this.imagePreview = imageControl.value;
        }
    }

    
}