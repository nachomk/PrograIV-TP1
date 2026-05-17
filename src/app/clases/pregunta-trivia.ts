export interface PreguntaTrivia {
    id: string;
    category: string;
    format: string;
    question: string;
    correctAnswers: string;
    incorrectAnswers: string[];
    imageUrl?: string;
}

export interface RespuestaTriviaApi {
    questions: PreguntaTrivia[];
    total: number;
    page: number;
    perPage: number;
}

export interface OpcionTrivia {
    texto: string;
    esCorrecta: boolean;
}