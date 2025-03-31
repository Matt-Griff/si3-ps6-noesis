export interface Answer {
    intitule: string;
    img: string;
    isCorrect: boolean;
}

export interface Question {
    id: string;
    intitule: string;
    answers: Answer[];
    img?: string;
}