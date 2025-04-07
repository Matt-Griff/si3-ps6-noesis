export interface Answer {
    text: string;
    image?: string;  //opt
    isCorrect: boolean;
    hidden: boolean;
}

export interface Question {
    id: string;
    intitule: string;
    answers: Answer[];
    img?: string
    selectedOptionIndex?: number;
    message: string ;
    answerChecked: boolean;
    showValidationButton: boolean ;
    showNextButton: boolean;
    numberOfErrors: number;
    hint?: string;
}
