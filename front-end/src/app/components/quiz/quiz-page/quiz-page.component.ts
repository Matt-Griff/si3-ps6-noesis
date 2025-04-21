import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfigurationProfile } from 'src/models/configuration-profile.model';
import { Quiz } from 'src/models/quiz.model';
import { QuizLogicService } from 'src/services/quiz-logic.service';
import { QuizService } from 'src/services/quiz-service.service';
import { UserService } from 'src/services/user-service.service';

@Component({
  selector: 'app-quiz-page',
  templateUrl: './quiz-page.component.html',
  styleUrls: ['./quiz-page.component.scss']
})
export class quizPage {
  quiz!: Quiz;
  quizList!: Quiz[];
  questionNumber: string = '0';
  hintDisplay: boolean = false;
  hintTimer : number = 2000; // 2 seconds
  numberOfErrorsThreshold: number = 3; 
  numberOfErrors: number = 0;
  displayAnswer: boolean = false;
  answerTimer : number = 5000;
  config!: ConfigurationProfile; 
  displayInteractionReminder: boolean = false; 

  constructor(private route: ActivatedRoute, private router: Router, public quizService: QuizService, public quizLogic: QuizLogicService, public userService: UserService) { }

  ngOnInit(): void {
    const quizId = this.route.snapshot.paramMap.get('id');

    this.quizService.quizzes$.subscribe((quizzes: Quiz[]) => {
      this.quiz = quizzes.find((q) => q.id === quizId)!;

      if (!this.quiz) {
        console.error('Quiz introuvable !');
      }
    });

    this.configQuiz();
  }

  configQuiz() {
    this.config = this.userService.getDefaultUserConfiguration();
    if(this.config.hintAfterXSeconds > 0){
      this.hintTimer = this.config.hintAfterXSeconds * 1000; 
      this.activateHint();
    }
    if(this.config.interactionReminderAfterXSeconds > 0){
      this.activateReminder();
    }
    this.numberOfErrorsThreshold = this.config.skipToNextQuestionAfterXFails;
  }

  activateReminder() {
    this.displayInteractionReminder = false;
    setTimeout(() => {
      this.displayInteractionReminder = true;
    }, this.config.interactionReminderAfterXSeconds * 1000);
  }

  activateHint() {
    this.hintDisplay = false;
    setTimeout(() => {
      this.hintDisplay = true;
    }, this.hintTimer);
  }
  
  nextQuestion(){
    if(this.quizCompleted()){
      this.router.navigate(['/']);
      return;
    }  
    this.displayAnswer = false; 
    this.resetQuestionConfiguration();

    let number = parseInt(this.questionNumber);
    number += 1;
    this.questionNumber = number.toString();
  }

  resetQuestionConfiguration(){
    this.activateHint();
    this.activateReminder();
  }

  quizCompleted(){
    let number = parseInt(this.questionNumber);
    if (number + 1 >= this.quiz.questions.length){
      return true;
    }
    return false;
  }

  questionNumberInt(){
    return parseInt(this.questionNumber);
  }

  getIdofCurrentQuestion(){
    return this.quiz.questions[this.questionNumberInt()].id;
  }

  getNumberOfAnswers(){
    return this.quizLogic.getNumberOfAnswers(this.quiz,this.getIdofCurrentQuestion());
  }

  getGridTemplateColumns(): string {
    const total = this.getNumberOfAnswers();
    const maxColumns = Math.min(total, 4);
    return `repeat(${maxColumns}, 1fr)`;
  }

  validateQuestion(){
    this.quizLogic.validateAnswer(this.quiz.id, this.quiz.questions[this.questionNumberInt()].id);

    // Check if the number of errors is below the threshold
    if(this.quiz.questions[this.questionNumberInt()].numberOfErrors >= this.numberOfErrorsThreshold){
      this.displayAnswer = true;
      setTimeout(() => {
        this.nextQuestion();   
      }, this.answerTimer);  
    }
  }

  selectAnswer(answerId : number){
      this.quizLogic.selectOption(this.quiz.id, this.quiz.questions[this.questionNumberInt()].id, answerId)
  }

  confirmAnswer(answerId: number){
    this.selectAnswer(answerId);
    this.validateQuestion();
  }

  getLetterForQuestion(number: number): string {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    return alphabet[number % alphabet.length];
  }
}
