export interface Answer {
    id: string;
    text: string;
    image?: string;  //opt
    isCorrect: boolean;
    hidden: boolean;
    nbClicked: number; // Number of times the answer has been tried
}

export interface Question {
    id: string;
    intitule: string;
    answers: Answer[];
    img?: string
    selectedOptionId?: string;
    message: string ;
    answerChecked: boolean;
    showValidationButton: boolean ;
    showNextButton: boolean;
    numberOfErrors: number;
    hint?: string;
    difficulty: Difficulty;
    answered: boolean;
}

export enum Difficulty {
    Easy = 'Facile',
    Medium = 'Moyen',
    Difficult = 'Difficile',
}