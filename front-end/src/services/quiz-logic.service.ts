import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root' // Disponible dans toute l'application
})
export class QuizLogicService {
  // Déplacez ici toutes les propriétés et méthodes communes
  question: string = "Quelle est la capitale de la France ?";
  selectedOptionIndex: number | null = null;
  message: string = '';
  answerChecked: boolean = false;
  showValidationButton: boolean = false;
  showNextButton: boolean = false;

  options: {
    text: string;
    image?: string;  
    isCorrect: boolean;
    hidden: boolean;
  }[] = [
    { text: 'Rome', image: 'assets/rome.jpg', isCorrect: false, hidden: false },
    { text: 'Barcelone', image: 'assets/barcelone.jpg', isCorrect: false, hidden: false },
    { text: 'Paris', image: 'assets/paris.jpg', isCorrect: true, hidden: false }
  ];

  validateAnswer() {
    if (this.selectedOptionIndex === null) return;
    
    const visibleOptions = this.getVisibleOptions();
    const selectedOption = visibleOptions[this.selectedOptionIndex];
    this.answerChecked = true;

    if (selectedOption.isCorrect) {
      this.message = "✅ Bravo, bonne réponse !";
      this.showValidationButton = false;
      this.showNextButton = true;
    } else {
      this.message = "Vous y êtes presque! Essayez encore.";
      const originalIndex = this.options.findIndex(opt => opt.text === selectedOption.text);
      if (originalIndex !== -1) {
        setTimeout(() => {
          this.options[originalIndex].hidden = true;
          this.answerChecked = false; 
          this.selectedOptionIndex = null;
          this.showValidationButton = false;
        }, 1000);
      }
    }
  }

  isSelectedOptionCorrect(): boolean {
    if (this.selectedOptionIndex === null) return false;
    const options = this.getVisibleOptions();
    return options[this.selectedOptionIndex]?.isCorrect ?? false;
  }

  selectOption(index: number) {
    if (this.answerChecked) return;
    
    this.selectedOptionIndex = index;
    this.showValidationButton = true;
    this.message = "Cliquez sur Valider pour confirmer votre réponse";
  }

  resetSelection() {
    this.selectedOptionIndex = null;
    this.showValidationButton = false;
    this.message = '';
  }

  getVisibleOptions() {
    return this.options.filter(option => !option.hidden);
  }
}