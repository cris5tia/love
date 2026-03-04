import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, animate, transition, keyframes, query, stagger } from '@angular/animations';
import { QuizService, QuizQuestion } from './quiz.service';
import { ParticlesComponent } from './particles.component';

type Screen = 'intro' | 'quiz' | 'result';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ParticlesComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  animations: [
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(24px)' }),
        animate('600ms cubic-bezier(0.16, 1, 0.3, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, transform: 'translateY(-16px)' }))
      ])
    ]),
    trigger('optionAnim', [
      transition(':enter', [
        query('.option-btn', [
          style({ opacity: 0, transform: 'translateX(-20px)' }),
          stagger(80, [
            animate('400ms cubic-bezier(0.16, 1, 0.3, 1)', style({ opacity: 1, transform: 'translateX(0)' }))
          ])
        ], { optional: true })
      ])
    ]),
    trigger('pulse', [
      transition('* => correct', [
        animate('500ms', keyframes([
          style({ transform: 'scale(1)', offset: 0 }),
          style({ transform: 'scale(1.04)', offset: 0.4 }),
          style({ transform: 'scale(1)', offset: 1 })
        ]))
      ])
    ]),
    trigger('scoreReveal', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.7)' }),
        animate('700ms 200ms cubic-bezier(0.34, 1.56, 0.64, 1)', style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class AppComponent implements OnInit {
  screen: Screen = 'intro';
  questions: QuizQuestion[] = [];
  currentIndex = 0;
  selectedOption: number | null = null;
  isAnswered = false;
  score = 0;
  answeredCorrectly: boolean[] = [];
  showExplanation = false;
  pulseState = 'idle';

  constructor(public quizService: QuizService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.questions = this.quizService.questions;
  }

  get current(): QuizQuestion {
    return this.questions[this.currentIndex];
  }

  get progress(): number {
    return ((this.currentIndex) / this.questions.length) * 100;
  }

  get scoreResult() {
    return this.quizService.getScoreMessage(this.score, this.questions.length);
  }

  startQuiz() {
    this.screen = 'quiz';
  }

  selectOption(index: number) {
    if (this.isAnswered) return;
    this.selectedOption = index;
    this.isAnswered = true;
    const correct = index === this.current.correctIndex;
    if (correct) {
      this.score++;
      this.pulseState = 'correct';
      setTimeout(() => this.pulseState = 'idle', 600);
    }
    this.answeredCorrectly[this.currentIndex] = correct;
    setTimeout(() => this.showExplanation = true, 200);
  }

  getOptionClass(index: number): string {
    if (!this.isAnswered) return '';
    if (index === this.current.correctIndex) return 'correct';
    if (index === this.selectedOption) return 'wrong';
    return 'dimmed';
  }

  next() {
    this.showExplanation = false;
    this.isAnswered = false;
    this.selectedOption = null;

    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
    } else {
      this.screen = 'result';
    }
  }

  restart() {
    this.currentIndex = 0;
    this.score = 0;
    this.selectedOption = null;
    this.isAnswered = false;
    this.showExplanation = false;
    this.answeredCorrectly = [];
    this.screen = 'intro';
  }
}
