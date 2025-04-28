import { Component, Input, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Question } from "src/models/question.model";
import { Quiz } from "src/models/quiz.model";
import { isQuizVerificationValid } from "src/utils/quiz-verfication";

@Component({
    selector: 'app-quiz-creation-configurator',
    templateUrl: './quizCreationConfigurator.component.html',
    styleUrls: ['./quizCreationConfigurator.component.css']
})

export class QuizCreationConfigurator implements OnInit {

    @Input()
    public quiz: Quiz = {} as Quiz;

    public formGroup!: FormGroup;

    constructor(private formBuilder: FormBuilder) {
        
    }

    ngOnInit(): void {
        this.formGroup = this.formBuilder.group({
            name: [this.quiz.name.startsWith("default") ? "" : this.quiz.name],
            theme: [this.quiz.theme?.startsWith("default") ? "" : this.quiz.theme],
            description: [this.quiz.description?.startsWith("default") ? "" : this.quiz.description],
            withImage: [this.quiz.withImage, Validators.required],
        });

        this.formGroup.valueChanges.subscribe((value) => {
            this.quiz.name = value.name;
            this.quiz.theme = value.theme;
            this.quiz.description = value.description;
            this.quiz.withImage = value.withImage;

        });
    }


}