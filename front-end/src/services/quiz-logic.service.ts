import { Injectable } from '@angular/core';
import { Quiz } from '../models/quiz.model';
import { Answer, Question } from '../models/question.model';
import { QUIZ_LIST } from '../mocks/quiz.mock';

@Injectable({
  providedIn: 'root'
})
export class QuizLogicService {
  private quizzes: Quiz[] = QUIZ_LIST; 

  // Validate the answer for a specific question in a quiz
  validateAnswer(quizId: string, questionId: string, triedThreshold: number): Boolean {
    const quiz = this.quizzes.find(x => x.id === quizId);
    if (!quiz) {
      console.error("Error: Quiz not found in QuizLogicService");
      return false;
    }
  
    const question = quiz.questions.find(x => x.id === questionId);
    if (!question) {
      console.error("Error: Question not found in QuizLogicService");
      return false;
    }
  
    const selectedOptionId = question.selectedOptionId;
    if (selectedOptionId == null) return false;
  
    const visibleOptions = question.answers;
    const selectedOption = visibleOptions.find(opt => opt.id === selectedOptionId);
    if (!selectedOption) {
      console.error("Error: Selected option not found in QuizLogicService");
      return false;
    }
  
    question.answerChecked = true;
    selectedOption.nbClicked++;
  
    if (selectedOption.isCorrect) {
      question.message = "✅ Bravo, bonne réponse !";
      question.showValidationButton = false;
      question.showNextButton = true;
      return true;
    } else {
      question.numberOfErrors++;
      question.message = "Vous y êtes presque! Essayez encore.";
      
      const originalIndex = question.answers.findIndex(opt => opt.text === selectedOption.text);
      if (originalIndex !== -1) {
        setTimeout(() => {
          if(question.numberOfErrors >= triedThreshold) {
            question.answers[originalIndex].hidden = true;
          }
          question.answerChecked = false;
          question.selectedOptionId = undefined;
          question.showValidationButton = false;
        }, 1000);
      }
      return false;
    }
  }
  
  // Check if the selected option is correct for a specific question
  isSelectedOptionCorrect(quizId: string, questionId: string): boolean {
    const quiz = this.quizzes.find(x => x.id === quizId);
    if (!quiz) {
      console.error("Error: Quiz not found in QuizLogicService");
      return false;
    }
  
    const question = quiz.questions.find(x => x.id === questionId);
    if (!question) {
      console.error("Error: Question not found in QuizLogicService");
      return false;
    }
  
    const selectedOptionId = question.selectedOptionId;
    if (selectedOptionId == null) return false;
  
    const options = question.answers;
    const selectedOption = options.find(opt => opt.id === selectedOptionId);
  
    return !!selectedOption?.isCorrect;
  }  

  // Select an option for a specific question
  selectOption(quizId: string, questionId: string, index: string): void {
    let quiz = this.quizzes.find(x => x.id === quizId);
    if (!quiz) return;
    let question = quiz.questions.find(x => x.id === questionId);
    if (!question || question.answerChecked) return;

    question.selectedOptionId = index;
    question.showValidationButton = true;
    question.message = "Cliquez sur Valider pour confirmer votre réponse";
  }

  // Reset the selected option and validation button for a specific question
  resetSelection(quizId: string, questionId: string) {
    let quiz = this.quizzes.find(x => x.id === quizId);
    if (!quiz) return;
    let question = quiz.questions.find(x => x.id === questionId);
    if (!question) return;

    question.selectedOptionId = undefined;
    question.showValidationButton = false;
    question.message = '';
  }

  // Return the answers of a question with a maximum amount of answers
  getVisibleOptions(question: Question, numberMaxOfAnswers: number = 10): Answer[] {
    let visibleOptions = question.answers.filter(answer => !answer.hidden);
  
    if (visibleOptions.length <= numberMaxOfAnswers) {
      return this.shuffleArray(visibleOptions);
    }
  
    let correctAnswers = visibleOptions.filter(answer => answer.isCorrect);
    let incorrectAnswers = visibleOptions.filter(answer => !answer.isCorrect);
  
    let options: Answer[] = [];
    if (correctAnswers.length > 0) {
      const randomCorrect = correctAnswers[Math.floor(Math.random() * correctAnswers.length)];
      options.push(randomCorrect);
    }
  
    while (options.length < numberMaxOfAnswers && incorrectAnswers.length > 0) {
      const randomIndex = Math.floor(Math.random() * incorrectAnswers.length);
      options.push(incorrectAnswers.splice(randomIndex, 1)[0]);
    }
  
    return this.shuffleArray(options);
  }
  
  // Shuffle an array
  shuffleArray(array: any[]) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // Get the number of visible answers for a specific question
  getNumberOfAnswers(quiz: Quiz, questionId : string): number {
    let count = 0;
    quiz.questions.forEach(question => {
      if (question.id !== questionId) return;
      question.answers.forEach(answer => {
        if (!answer.hidden ) {
          count++;
        }
      });
    });
    return count;
  }

  // Get the correct answer for a specific question
  getCorrectAnswers(quiz: Quiz, questionId: string): string {
    let correctAnswer = "";
    quiz.questions.forEach(question => {
      if (question.id === questionId) {
        const correct = question.answers.find(answer => answer.isCorrect);
        if (correct) {
          correctAnswer = correct.text;
        }
      }
    });
    return correctAnswer;
  }
  
}
