import { Injectable } from '@angular/core';
import { Quiz } from '../models/quiz.model';
import { Question } from '../models/question.model';
import { QUIZ_LIST } from '../mocks/quiz.mock';

@Injectable({
  providedIn: 'root'
})
export class QuizLogicService {
  private quizzes: Quiz[] = QUIZ_LIST; 

  validateAnswer(quizId: string, questionId: string) {
    let quiz = this.quizzes.find(x => x.id === quizId);
    if (!quiz) {
      console.error("Error: Quiz not found in QuizLogicService");
      return;
    }
    let question = quiz.questions.find(x => x.id === questionId);
    if (!question || question === undefined) {
      console.error("Error: Question not found in QuizLogicService");
      return;
    }
    if (question.selectedOptionIndex === null || question.selectedOptionIndex === undefined) return;

    const visibleOptions = this.getVisibleOptions(quiz, question);
    const selectedOption = visibleOptions[question.selectedOptionIndex];
    question.answerChecked = true;

    if (selectedOption?.isCorrect) {
      question.message = "✅ Bravo, bonne réponse !";
      question.showValidationButton = false;
      question.showNextButton = true;
    } else {
      question.numberOfErrors++;
      question.message = "Vous y êtes presque! Essayez encore.";
      const originalIndex = question.answers.findIndex(opt => opt.text === selectedOption.text);
      if (originalIndex !== -1) {
        setTimeout(() => {
          question!.answers[originalIndex].hidden = true;
          question!.answerChecked = false; 
          question!.selectedOptionIndex = undefined;
          question!.showValidationButton = false;
        }, 1000);
      }
    }
  }

  isSelectedOptionCorrect(quizId: string, questionId: string): boolean {
    let quiz = this.quizzes.find(x => x.id === quizId);
    if (!quiz) {
      console.error("Error: Quiz not found in QuizLogicService");
      return false;
    }
    let question = quiz.questions.find(x => x.id === questionId);
    if (!question) {
      console.error("Error: Question not found in QuizLogicService");
      return false;
    }
    if (question.selectedOptionIndex === null || question.selectedOptionIndex === undefined ) return false;
    const options = this.getVisibleOptions(quiz, question);
    return options[question.selectedOptionIndex]?.isCorrect ?? false;
  }

  selectOption(quizId: string, questionId: string, index: number) {
    let quiz = this.quizzes.find(x => x.id === quizId);
    if (!quiz) return;
    let question = quiz.questions.find(x => x.id === questionId);
    if (!question || question.answerChecked) return;

    question.selectedOptionIndex = index;
    question.showValidationButton = true;
    question.message = "Cliquez sur Valider pour confirmer votre réponse";
  }

  resetSelection(quizId: string, questionId: string) {
    let quiz = this.quizzes.find(x => x.id === quizId);
    if (!quiz) return;
    let question = quiz.questions.find(x => x.id === questionId);
    if (!question) return;

    question.selectedOptionIndex = undefined;
    question.showValidationButton = false;
    question.message = '';
  }

  getVisibleOptions(quiz: Quiz, question: Question) {
    return question.answers.filter(answer => !answer.hidden);
  }

  getNumberOfAnswers(quiz: Quiz, questionId : string): number {
    let count = 0;
    quiz.questions.forEach(question => {
      if (question.id !== questionId) return;
      question.answers.forEach(answer => {
        if (!answer.hidden) {
          count++;
        }
      });
    });
    return count;
  }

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
