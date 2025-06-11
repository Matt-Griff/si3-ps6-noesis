import { Component, Input, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router } from "@angular/router";
import { BehaviorSubject } from "rxjs";
import { Question } from "src/models/question.model";
import { Quiz } from "src/models/quiz.model";
import { QuizCreationService } from "src/services/quiz-creation.service";
import { ActivatedRoute } from "@angular/router";
import { QuizCreationConfigurator } from "../quizConfigurator/quizCreationConfigurator.component";

@Component({
    selector: 'app-quiz-creation-page',
    templateUrl: './quizCreationPage.component.html',
    styleUrls: ['./quizCreationPage.component.css']
})

export class QuizCreationPage implements OnInit, OnDestroy{
    
    public quiz!: Quiz;
    public quizId: string = '';
    public questions$$: BehaviorSubject<Question[]> = new BehaviorSubject<Question[]>([]);
    public questions: Question[] = [];
    private quizCreationService: QuizCreationService;
    private isUpdating: boolean = false;

    @ViewChild(QuizCreationConfigurator)
    configuratorComponent!: QuizCreationConfigurator;
    
    constructor(quizCreationService: QuizCreationService, private router: Router, private route: ActivatedRoute) {
        this.quizCreationService = quizCreationService;
    }

    ngOnInit(): void {
        this.quizId = this.route.snapshot.paramMap.get('id') || '';
        if(this.quizId !== '') {
            this.isUpdating = true;
        }
        console.log("Is updating: " + this.isUpdating);
        const state = history.state
        if(state) {
            const quizIndex = state.quizIndex ;
            if(this.quizId !== '') {
                this.quiz = this.quizCreationService.getQuizById(this.quizId) as Quiz;
                console.log("Quiz retreived + " + this.quiz);
            }else{
                this.quiz = this.quizCreationService.getQuizById(quizIndex) as Quiz;
            }          
            ////////////////////////
            // Etant donné que le default quiz créé est détruit par un F5 ou un refresh de la page,
            // on va le recréer et relink les questions précédemment créées
            ////////////////////////

            if (!this.quiz) {
                this.quiz = this.quizCreationService.createNewQuiz();
                this.quizCreationService.addTemporaryQuiz(this.quiz);
                const questions = localStorage.getItem("questions");
                if (questions) {
                    const parsedQuestions = JSON.parse(questions) as Question[];
                    this.quiz.questions = parsedQuestions;
                } else {
                    this.quiz.questions = [];
                }
                localStorage.removeItem("questions");                
            }
        }
        this.questions = this.quiz.questions;
        this.questions$$.next(this.questions);
        this.questions$$.subscribe((questions) => {
            this.questions = questions;
        });
    }

    ngOnDestroy(): void {
        const currentNavigation = this.router.getCurrentNavigation();
        const targetUrl = currentNavigation?.finalUrl?.toString();

        if (!targetUrl?.includes('/question-config')) {
            this.quizCreationService.removeTemporaryQuiz(this.quiz.id)
            localStorage.removeItem("questions");
        }

    }

    public setQuizInfos(name: string, theme: string, description: string): void {
        this.quiz.name = name;
        this.quiz.theme = theme;
        this.quiz.description = description;
    }

    public isFormModified(): boolean {
        return this.configuratorComponent.isFormModified();
    }

    public isGoingToQuestionConfig(): boolean {
        return this.configuratorComponent.isGoingToQuestionConfig();
    }

    public disableGuardFn(): boolean {
        return this.configuratorComponent.disableGuardFn();
    }

}