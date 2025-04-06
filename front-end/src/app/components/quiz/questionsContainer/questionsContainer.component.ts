import { Component, Input, OnInit } from "@angular/core";
import { Question } from "src/models/question.model";
import { QUIZ_LIST } from "src/mocks/quiz.mock";
import { Router } from "@angular/router";
import { Quiz } from "src/models/quiz.model";
import { QuizCreationService } from "src/services/quiz-creation.service";
@Component({
    selector: 'app-questions-container',
    templateUrl: './questionsContainer.component.html',
    styleUrls: ['./questionsContainer.component.css']
})

export class QuestionsContainerComponent implements OnInit {

    @Input()
    public quiz: Quiz = {} as Quiz;
    public questions: Question[] = [];
    private quizCreationService: QuizCreationService;

    constructor(public router: Router, quizCreationService: QuizCreationService) {
        this.quizCreationService = quizCreationService;  
    }

    ngOnInit(): void {
        const state = history.state
        if(state.data) {
            this.quiz = state.data.quiz as Quiz;
        }
        this.questions = this.quiz.questions
    }

    public addQuestion(): void {
        this.questions.push(this.quizCreationService.createNewQuestion(this.quiz));
        this.navigateToQuestionConfig(this.quiz, this.questions[this.questions.length - 1]);
    }

    private navigateToQuestionConfig(quiz: Quiz, question: Question): void {
        const navigateExtras = {
            state: {
                data: {
                    quiz: quiz,
                    question: question
                }
            }
        };
        this.router.navigate(['/question-config'], navigateExtras);
    }
}