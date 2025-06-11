import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Router } from "@angular/router";
import { Answer, Difficulty, Question } from "src/models/question.model";
import { Quiz } from "src/models/quiz.model";
import { QuizCreationService } from "src/services/quiz-creation.service";

@Component({
    selector: 'app-question-configurator',
    templateUrl: './questionConfigurator.component.html',
    styleUrls: ['./questionConfigurator.component.css']
})

export class QuestionConfiguratorComponent implements OnInit {
    
    public quiz: Quiz = {} as Quiz;
    private question: Question = {} as Question;
    public answers: Answer[] = [] as Answer[];
    private quizCreationService: QuizCreationService;

    public formGroup!: FormGroup;

    constructor(private router: Router, quizCreationService: QuizCreationService, private formBuilder: FormBuilder) {
        this.quizCreationService = quizCreationService;
    }

    ngOnInit(): void {
        const state = history.state;
        const quizIndex = state.quizIndex;
        const questionIndex = state.questionIndex;
        if (quizIndex && questionIndex) {
            this.quiz = this.quizCreationService.getQuizById(quizIndex) as Quiz;
            this.question = this.quiz.questions.find((question) => question.id === questionIndex) as Question;
            this.answers = this.question.answers;
        }

        this.formGroup = this.formBuilder.group({
            intitule: [(this.question.intitule.startsWith("default")) ? "" : this.question.intitule],
            correctAnswer: [this.question.answers.findIndex((answer) => answer.isCorrect)],
            difficulty: [this.question.difficulty || Difficulty.Easy],
            hint: [this.question.hint || ""]
        })

        this.formGroup.valueChanges.subscribe((value) => {
            this.question.intitule = value.intitule;
            
            this.answers.forEach((answer, index) => {
                answer.isCorrect = index === value.correctAnswer;
            });
            this.question.difficulty = value.difficulty;
            this.question.answers = this.answers;
            this.question.hint = value.hint;

        });
    }

    public navigateToForm() : void {
        this.router.navigate(['/quiz-creation'], { state: { quizIndex: this.quiz.id } });
    }

    public addAnswer() : void {
        const newAnswer = this.quizCreationService.createNewAnswer(this.question);
        this.answers.push(newAnswer);
        this.question.answers = this.answers;
    }

    public removeAnswer(index: number): void {
        const confirmation = window.confirm('Êtes-vous sûr de vouloir supprimer cette réponse ?');
        
        if (confirmation) {
            this.answers.splice(index, 1);
            this.question.answers = this.answers;
            
            const currentCorrectIndex = this.formGroup.get('correctAnswer')?.value;
            if (currentCorrectIndex === index) {
            this.formGroup.get('correctAnswer')?.setValue(null);
            } else if (currentCorrectIndex > index) {
            this.formGroup.get('correctAnswer')?.setValue(currentCorrectIndex - 1);
            }
        }
    }
    public isCorrectAnswerMissing() : boolean {
        return this.answers.filter((answer) => answer.isCorrect).length === 0;
    }
}