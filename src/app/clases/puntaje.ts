export interface Puntaje {
    id?: number;
    email_usuario: string;
    juego: string;
    puntos: number;
    tiempo_segundos?: number | null;
    fecha?: string;
}