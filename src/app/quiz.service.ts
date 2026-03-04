import { Injectable } from '@angular/core';

export interface QuizQuestion {
  id: number;
  question: string;
  emoji: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

@Injectable({ providedIn: 'root' })
export class QuizService {
  readonly questions: QuizQuestion[] = [
    {
      id: 1,
      question: '¿Cuál es mi comida favorita?',
      emoji: '🍽️',
      options: ['Frijoles', 'Sudado de pollo', 'Arroz chino', 'Pasta'],
      correctIndex: 2,
      explanation: 'El arroz chino es mi favorito ❤️'
    },
    {
      id: 2,
      question: '¿Cuál es mi animal favorito?',
      emoji: '🐉',
      options: ['Dragón Komodo', 'Furia Nocturna', 'Lobo', 'Tigre'],
      correctIndex: 1,
      explanation: '¡Chimuelo es lo máximo! Inteligente, leal y con esos ojos hermosos... igual que tú 🖤'
    },
    {
      id: 3,
      question: '¿Qué es lo que más me gusta de ti físicamente?',
      emoji: '✨',
      options: ['Tu sonrisa', 'Tus manos', 'Tus ojos', 'Tu cabello'],
      correctIndex: 2,
      explanation: 'Tus ojos...Todo empezó ahí, en tus ojos. El primer flechazo, la primera vez que supe que eras tú ✨ 🥹'
    },
    {
      id: 4,
      question: '¿Cuál es mi fecha de cumpleaños?',
      emoji: '🎂',
      options: ['14 de febrero', '17 de marzo', '21 de enero', '17 de febrero'],
      correctIndex: 3,
      explanation: '¡17 de febrero! Una fecha que nunca se te puede olvidar porque te mando los de la moto 🏍️'
    },
  ];

  getScoreMessage(score: number, total: number): { title: string; message: string; emoji: string } {
    if (score === total) return {
      title: '¡Wiiiiii jajajaja asi esss!',
      message: 'Te amo muchooooooooo mi cakita hermosa 😍',
      emoji: '😍'
    };
    if (score >= 3) return {
      title: 'Casi perfecta',
      message: 'Pero recuerda que no se puede olvidar nada del amor de tu vida 🌹',
      emoji: '🌹'
    };
    if (score === 2) return {
      title: 'Vas bien...',
      message: 'Vas bien, Creo que solo te faltan unos 1mil besos mios para que recuerdes lo demás❤️',
      emoji: '❤️'
    };
    if (score === 1) return {
      title: 'Ya parezco Coco',
      message: 'Me vas echando al olvido poco a poco... ya parezco COCO. Mejor vete con el mozo😢',
      emoji: '💀'
    };
    return {
      title: 'Ya no te quiero',
      message: 'Cero. CERO. Así que ya no te hablo, no me escribas, chao 😡',
      emoji: '🚫'
    };
  }
}