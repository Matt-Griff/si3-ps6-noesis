import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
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
export class quizPage implements OnInit, OnDestroy{
  quiz!: Quiz;
  quizList!: Quiz[];
  questionNumber: string = '0';
  hintDisplay: boolean = false;
  hintTimer : number = 2000; // 2 seconds
  numberOfErrorsThreshold: number = 3; 
  numberOfErrors: number = 0;
  displayAnswer: boolean = false;
  answerTimer : number = 2000;
  config!: ConfigurationProfile; 
  displayInteractionReminder: boolean = false; 
  answerDisabled: boolean = false; 
  listAnswers: Answer[] = [];
  currentDifficulty: Difficulty = Difficulty.Easy; // Default difficulty
  currentStreak: number = 0; // Streak of correct or incorrect answers can be negative
  difficultyThreshold: number = 1; // Number of correct answers to increase or decrease difficulty
  quizFinished: boolean = false;
  answerClickedThreshold: number = 3; // Number of times the answer has been clicked before it is hidden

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
    if (!quizId) {
      console.error('Quiz ID non trouvé dans l’URL.');
      return;
    }

    this.quizService.quizzes$.subscribe((quizzes: Quiz[]) => {
      const foundQuiz = quizzes.find(q => q.id.toString() === quizId);
      
      if (foundQuiz && foundQuiz?.questions?.length > 0
        && foundQuiz.questions.every(q => Array.isArray(q.answers) && q.answers.length > 0)
      ) {
        this.quiz = foundQuiz;
        this.configQuiz();
        this.startQuestionTimer();
      } else {
        console.error('Quiz introuvable ou vide !');
      }
    });
  }

  ngOnDestroy(): void {
    this.quizService.resetQuiz(this.quiz.id);
  }



  configQuiz() {
    this.config = this.userService.getCurrentUserConfiguration();

    if (!this.quiz || !this.quiz.questions || this.quiz.questions.length === 0) {
      console.error('Quiz ou questions non chargés');
      return;
    }

    if (this.config.hintAfterXSeconds > 0) {
      this.hintTimer = this.config.hintAfterXSeconds * 1000;
      this.activateHint();
    }

    if (this.config.interactionReminderAfterXSeconds > 0) {
      this.activateReminder();
    }

    this.numberOfErrorsThreshold = this.config.skipToNextQuestionAfterXFails;
    this.answerClickedThreshold = this.config.RemoveAnswerAfterXFails;

    const currentQuestion = this.quiz.questions[this.questionNumberInt()];
    this.listAnswers = this.quizLogic.getVisibleOptions(currentQuestion, this.config.maximumOfAnswersPerQuestion);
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
    this.hintDisplay = false;

    this.displayAnswer = false; 

    this.resetQuestionConfiguration();

    let nextIndex = this.getNextQuestionNumber();
    if(nextIndex === -1){
      this.statsService.incrementGamesPlayed(this.userService.getCurrentUserId());
      this.quizFinished = true;
      this.sendStats();
      // Reload to home page
      // this.router.navigate(['/']).then(() => {
      //   window.location.reload();
      // });
      return;
    }  
    this.questionNumber = nextIndex.toString();
    this.listAnswers = this.quizLogic.getVisibleOptions(this.quiz.questions[this.questionNumberInt()], this.config.maximumOfAnswersPerQuestion);
    this.startQuestionTimer();
  }

  resetQuestionConfiguration(){
    this.activateHint();
    this.activateReminder();
    this.quiz.questions[parseInt(this.questionNumber)].answered = true;
  }

 

  questionNumberInt() {
    const num = parseInt(this.questionNumber);
    if (!this.quiz || !this.quiz.questions || isNaN(num) || num >= this.quiz.questions.length) {
      return 0;
    }
    return num;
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
    console.log('validateQuestion() called');
    console.log("quiz.id →", this.quiz.id);
    console.log("question.id →", this.getIdofCurrentQuestion());

    this.quizLogic
      .validateAnswer(this.quiz.id, this.getIdofCurrentQuestion(), this.answerClickedThreshold)
      .subscribe((isCorrect: boolean) => {
        console.log(`Résultat validation : ${isCorrect ? 'Correct' : 'Incorrect'}`);
        if (isCorrect) {
          this.currentStreak++;
        }

        const responseTime = (Date.now() - this.questionStartTime) / 1000;

        this.statsService.recordAnswer(
          this.quiz.id,
          this.getIdofCurrentQuestion(),
          isCorrect,
          responseTime,
          this.currentDifficulty,
          this.hintDisplay
        );

        this.statsService.statsUpdated.next();

        if (this.quiz.questions[this.questionNumberInt()].numberOfErrors >= this.numberOfErrorsThreshold) {
          this.displayAnswer = true;
          this.answerDisabled = true;

          if (this.currentStreak > 0) {
            this.currentStreak--;
          }

          setTimeout(() => {
            this.nextQuestion();
          }, this.answerTimer);
        }


      });
  }


  /*selectAnswer(answerId: string) {
    const question = this.quiz.questions[this.questionNumberInt()];

    // ✅ Mise à jour locale — Angular le voit !
    question.selectedOptionId = answerId;
    question.answerChecked = false;
    question.showValidationButton = true;
    question.message = 'Cliquez sur Valider pour confirmer votre réponse';

    // ✅ Envoi au backend via le service, mais affichage géré localement
    this.quizLogic.selectOption(this.quiz.id, question.id, answerId).subscribe(() => {
      console.log('Réponse sélectionnée enregistrée côté backend');
    });
  }*/




  confirmAnswer(answerId: string, questionId: string) {
    console.log('confirmAnswer() called');
    this.clickAnswer(questionId, answerId);
    this.validateQuestion();
  }


  getLetterForQuestion(number: number): string {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    return alphabet[number % alphabet.length];
  }

  clickAnswer(questionId: string, answerId: string) {
    if (!this.config) {
      console.warn('⚠️ config non chargée au moment de clickAnswer()');
      return;
    }

    console.log(`clickAnswer() → questionId: ${questionId}, answerId: ${answerId}`);
    if (!this.answerDisabled) {
      const question = this.quiz.questions[this.questionNumberInt()];
      question.selectedOptionId = answerId;
      question.answerChecked = false;

      if (this.config.confirmationBeforeValidation){
        question.showValidationButton = true;
        question.message = 'Cliquez sur Valider pour confirmer votre réponse';
      } else {
        this.validateQuestion();
        this.quizLogic.resetSelection(this.quiz.id, questionId);
      }


      console.log('→ showValidationButton:', question.showValidationButton);
      console.log('→ message:', question.message);

      // ✅ Appel service
      this.quizLogic.selectOption(this.quiz.id, questionId, answerId).subscribe(() => {
        console.log('Option sélectionnée mise à jour sur le backend');
      });

      // ✅ Ne valide pas automatiquement même si confirmationBeforeValidation = false
      // (pour test : laisse ce bloc commenté)
      /*
      if (!this.config.confirmationBeforeValidation) {
        this.validateQuestion();
      }
      */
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

  private sendStats() {
    this.statsService.sendStats(this.quiz.id);
  }




  cancelAnswer() {
    const question = this.quiz.questions[this.questionNumberInt()];
    question.selectedOptionId = undefined;
    question.showValidationButton = false;
    question.message = '';
    question.answerChecked = false;

    this.quizLogic.resetSelection(this.quiz.id, question.id).subscribe(() => {
      console.log("Réponse annulée côté backend");
    });
  }


}

