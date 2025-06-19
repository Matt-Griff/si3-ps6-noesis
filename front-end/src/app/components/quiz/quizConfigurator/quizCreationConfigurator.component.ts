import { Component, Input, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { Question } from "src/models/question.model";
import { Quiz } from "src/models/quiz.model";
import { QuizCreationService } from "src/services/quiz-creation.service";
import { isQuizVerificationValid } from "src/utils/quiz-verfication";

@Component({
    selector: 'app-quiz-creation-configurator',
    templateUrl: './quizCreationConfigurator.component.html',
    styleUrls: ['./quizCreationConfigurator.component.css']
})

export class QuizCreationConfigurator implements OnInit {

    @Input()
    public quiz: Quiz = {} as Quiz;

    @Input()
    public isUpdating: boolean = false;

    public formGroup!: FormGroup;
    private initialFormValues: any = {};
    private initialQuestions: Question[] = [];

    public warningMessage: string = "";
    private disableGuard: boolean = false;

    constructor(private formBuilder: FormBuilder, private quizCreationService: QuizCreationService, private router: Router) {
        
    }

    ngOnInit(): void {
        this.formGroup = this.formBuilder.group({
            name: [this.quiz.name.startsWith("default") ? "" : this.quiz.name],
            theme: [this.quiz.theme?.startsWith("default") ? "" : this.quiz.theme],
            description: [this.quiz.description?.startsWith("default") ? "" : this.quiz.description],
            withImage: [this.quiz.withImage, Validators.required],
        });

        this.initialFormValues = { ...this.formGroup.value};

        this.formGroup.valueChanges.subscribe((value) => {
            this.quiz.name = value.name;
            this.quiz.theme = value.theme;
            this.quiz.description = value.description;
            this.quiz.withImage = value.withImage;

        });
    }

    public saveQuiz(): void {
        const validation = isQuizVerificationValid(this.quiz);
        if (!validation.isPassed) {     
            this.warningMessage = validation.message;
            return;       
        }
        this.disableGuard = true;
        if(!this.quizCreationService.isNewQuiz(this.quiz.id)) {   
            this.quizCreationService.updateQuiz(this.quiz);
        }else{
            this.quizCreationService.addQuiz(this.quiz);
        }
        this.router.navigate(['/homepage']);
    }

    public cancelQuiz(): void {
        if(this.quizCreationService.isNewQuiz(this.quiz.id)) {
            this.quizCreationService.removeTemporaryQuiz(this.quiz.id);
        }
        this.router.navigate(['/homepage']);       
    }

    public isFormModified(): boolean {
        const formValuesChanged = Object.keys(this.formGroup.value).some(key => {
            return this.formGroup.value[key] !== this.initialFormValues[key];
        });

        const questionsChanged = this.quiz.questions.length !== this.initialQuestions.length ||
            this.quiz.questions.some((q, index) => {
                return q.id !== this.initialQuestions[index]?.id ||
                    q.intitule !== this.initialQuestions[index]?.intitule ||
                    q.answers.length !== this.initialQuestions[index]?.answers.length ||
                    q.answers.some((a, aIndex) => a.text !== this.initialQuestions[index]?.answers[aIndex]?.text);
            });

        return formValuesChanged || questionsChanged;
    }

    public isGoingToQuestionConfig(): boolean {
        const currentNavigation = this.router.getCurrentNavigation();
        const targetUrl = currentNavigation?.finalUrl?.toString();
        return targetUrl?.includes('/question-config') as boolean;
    }

    public disableGuardFn(): boolean {
        return this.disableGuard;
    }


}