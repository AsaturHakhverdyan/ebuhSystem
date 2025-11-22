export interface IOption {
    id: string;
    text: string;
};

export interface IQuestion {
    id: string;
    text: string;
    options: IOption[];
    correctAnswerId: string;
};

export type TSavedAnswer = {
    answerId: string;
    isCorrect: boolean;
};
