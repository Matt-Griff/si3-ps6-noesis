import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { startWith } from 'rxjs';
import { ConfigurationProfile } from 'src/models/configuration-profile.model';
import { Answer, Difficulty } from 'src/models/question.model';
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
  answerTimer : number = 500;
  config!: ConfigurationProfile; 
  displayInteractionReminder: boolean = false; 
  answerDisabled: boolean = false; 
  listAnswers: Answer[] = [];
  currentDifficulty: Difficulty = Difficulty.Easy; // Default difficulty
  currentStreak: number = 0; // Streak of correct or incorrect answers can be negative
  difficultyThreshold: number = 1; // Number of correct answers to increase or decrease difficulty
  quizFinished: boolean = false;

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

    let number = this.getNextQuestionNumber();
    if(number === -1){
      this.quizFinished = true;
      // Reload to home page
      // this.router.navigate(['/']).then(() => {
      //   window.location.reload();
      // });
      return;
    }  
    this.questionNumber = number.toString();
    this.listAnswers = this.quizLogic.getVisibleOptions(this.quiz.questions[this.questionNumberInt()], this.config.maximumOfAnswersPerQuestion);
    this.startQuestionTimer();
  }

  resetQuestionConfiguration(){
    this.activateHint();
    this.activateReminder();
    this.quiz.questions[parseInt(this.questionNumber)].answered = true;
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
    if(this.quizLogic.validateAnswer(this.quiz.id, this.quiz.questions[this.questionNumberInt()].id)){
      this.currentStreak++; // Increase the streak
    }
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
      if(this.currentStreak > 0){
        this.currentStreak--; // Reset the streak
      }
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

  getColorDifficulty(difficulty: Difficulty): string {
    switch (difficulty) {
      case Difficulty.Easy:
        return 'green';
      case Difficulty.Medium:
        return 'orange';
      case Difficulty.Difficult:
        return 'red';
      default:
        return 'black';
    }
  }

  getNextQuestionNumber(): number {
    let number = -1;
    console.log(this.currentStreak, this.difficultyThreshold, this.currentDifficulty);

    // Handle difficulty adjustment based on streak
    if (Math.abs(this.currentStreak) > this.difficultyThreshold) {
        const wasWinning = this.currentStreak > 0;
        this.currentStreak = 0; // Reset the streak

        if (wasWinning) {
            // Increase difficulty
            switch (this.currentDifficulty) {
                case Difficulty.Easy:
                    this.currentDifficulty = Difficulty.Medium;
                    break;
                case Difficulty.Medium:
                    this.currentDifficulty = Difficulty.Difficult;
                    break;
                // No change for Difficult
            }
        } else {
            // Decrease difficulty
            switch (this.currentDifficulty) {
                case Difficulty.Medium:
                    this.currentDifficulty = Difficulty.Easy;
                    break;
                case Difficulty.Difficult:
                    this.currentDifficulty = Difficulty.Medium;
                    break;
                // No change for Easy
            }
        }
    }

    // First try to find a question at current difficulty
    number = this.quiz.questions.findIndex(q => q.difficulty === this.currentDifficulty && !q.answered);

    // If no question found at current difficulty, try lower difficulties
    if (number === -1 && this.currentDifficulty !== Difficulty.Easy) {
        // Try all available difficulties in order (Medium -> Easy)
        for (const difficulty of [Difficulty.Medium, Difficulty.Easy]) {
            number = this.quiz.questions.findIndex(q => q.difficulty === difficulty && !q.answered);
            if (number !== -1) {
                this.currentDifficulty = difficulty; // Update current difficulty
                break;
            }
        }
    }

    return number;
}
}
