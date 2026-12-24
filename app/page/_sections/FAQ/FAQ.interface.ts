export type FaqElement = {
    id: number;
    question: string;
    response: string;
};

export interface FaqCardInterface {
    faqEl: FaqElement;
    faqId: number;
    questionId: number | null;
    handleClick: (id: number)=> void;
};