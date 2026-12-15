import { Injectable } from '@angular/core';
import { CHALLENGES, FLASHCARDS, LESSONS, MODULES, QUESTIONS } from '../../data/catalogue';
@Injectable({ providedIn: 'root' })
export class Catalogue {
  readonly lessons = LESSONS;
  readonly modules = MODULES;
  readonly challenges = CHALLENGES;
  readonly questions = QUESTIONS;
  readonly flashcards = FLASHCARDS;
  lesson(id: string) {
    return this.lessons.find((item) => item.id === id);
  }
  challenge(id: string) {
    return this.challenges.find((item) => item.id === id || item.slug === id);
  }
}
