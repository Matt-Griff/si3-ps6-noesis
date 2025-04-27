import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { startWith } from 'rxjs';
import { ConfigurationProfile } from 'src/models/configuration-profile.model';
import { Answer } from 'src/models/question.model';
import { Quiz } from 'src/models/quiz.model';
import { QuizLogicService } from 'src/services/quiz-logic.service';
import { QuizService } from 'src/services/quiz-service.service';
import { UserService } from 'src/services/user-service.service';
import { StatsService } from 'src/services/user-stats.service';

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
  answerDisabled: boolean = false; 
  listAnswers: Answer[] = [];

  constructor(
    private route: ActivatedRoute, 
    private router: Router, 
    public quizService: QuizService, 
    public quizLogic: QuizLogicService, 
    public userService: UserService,
    private statsService: StatsService
  ) { }

  ngOnInit(): void {
    const quizId = this.route.snapshot.paramMap.get('id');

    this.quizService.quizzes$.subscribe((quizzes: Quiz[]) => {
      this.quiz = quizzes.find((q) => q.id === quizId)!;

      if (this.quiz) {
        this.startQuestionTimer();
      } else {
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
    this.listAnswers = this.quizLogic.getVisibleOptions(this.quiz.questions[this.questionNumberInt()], this.config.maximumOfAnswersPerQuestion);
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
    this.answerDisabled = false;
    if(this.quizCompleted()){
      this.statsService.incrementGamesPlayed(this.userService.getCurrentUserId());
      this.router.navigate(['/']);
      return;
    }  
    this.displayAnswer = false; 
    this.resetQuestionConfiguration();

    let number = parseInt(this.questionNumber);
    number += 1;
    this.questionNumber = number.toString();
    this.listAnswers = this.quizLogic.getVisibleOptions(this.quiz.questions[this.questionNumberInt()], this.config.maximumOfAnswersPerQuestion);
    this.startQuestionTimer();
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
    return this.listAnswers.length - this.quiz.questions[this.questionNumberInt()].answers.filter(answer => answer.hidden).length;
  }

  getGridTemplateColumns(): string {
    const total = this.getNumberOfAnswers();
    const maxColumns = Math.min(total, 4);
    return `repeat(${maxColumns}, 1fr)`;
  }

  private questionStartTime: number = Date.now();

  private startQuestionTimer(){
    this.questionStartTime = Date.now();
  }
  validateQuestion() {
    const isCorrect = this.quizLogic.validateAnswer(this.quiz.id, this.quiz.questions[this.questionNumberInt()].id);
    console.log('Enregistrement réponse :', {
      quizId: this.quiz.id,
      questionId: this.getIdofCurrentQuestion(), 
      isCorrect,
      userId: this.userService.getCurrentUserId() 
    });
  
    const responseTime = (Date.now() - this.questionStartTime) / 1000;
    
    this.statsService.recordAnswer(
      this.quiz.id,
      this.getIdofCurrentQuestion(),
      isCorrect,
      responseTime
    );
  
    this.statsService.statsUpdated.next(); 
  
    if(this.quiz.questions[this.questionNumberInt()].numberOfErrors >= this.numberOfErrorsThreshold){
      this.displayAnswer = true;
      this.answerDisabled = true;
      setTimeout(() => {
        this.nextQuestion();   
      }, this.answerTimer);  
    }
  }

  selectAnswer(answerId : string){
      this.quizLogic.selectOption(this.quiz.id, this.quiz.questions[this.questionNumberInt()].id, answerId)
  }

  confirmAnswer(answerId: string){
    this.selectAnswer(answerId);
    this.validateQuestion();
  }

  getLetterForQuestion(number: number): string {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    return alphabet[number % alphabet.length];
  }

  clickAnswer(questionId: string, answerId: string) {
    if(!this.answerDisabled){
      this.config.confirmationBeforeValidation ? this.selectAnswer(answerId) : this.confirmAnswer(answerId)
    }
  }

  getFontSize(): string {
    switch (this.config.fontSize) {
      case 'Small':
        return '1em';
      case 'Medium':
        return '2em';
      case 'Large':
        return '3em';
      default:
        return '1em';
    }
  }

  getImageSize(): string {
    switch (this.config.imageSize) {
      case 'Small':
        return '70%';
      case 'Medium':
        return '90%';
      case 'Large':
        return '100%';
      default:
        return '90%';
    }
  }
}
