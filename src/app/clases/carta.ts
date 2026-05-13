export interface Carta {
    code: string;
    image: string;
    value: string;
    suit: string;
  }
  
  export interface RespuestaMazo {
    success: boolean;
    deck_id: string;
    shuffled: boolean;
    remaining: number;
  }
  
  export interface RespuestaCarta {
    success: boolean;
    deck_id: string;
    cards: Carta[];
    remaining: number;
  }