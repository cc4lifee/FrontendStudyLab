import { InjectionToken } from '@angular/core';
import { EMPTY_PROGRESS, UserProgress } from '../models/study.models';

export interface StudyRepository {
  load(): Promise<UserProgress>;
  save(progress: UserProgress): Promise<void>;
}
export const STUDY_REPOSITORY = new InjectionToken<StudyRepository>('StudyRepository');

export function parseProgress(value: unknown): UserProgress {
  if (!value || typeof value !== 'object')
    throw new Error('The file must contain a progress object.');
  const data = value as Record<string, unknown>;
  if (data['version'] !== 1) throw new Error('Unsupported progress version. Expected version 1.');
  for (const key of [
    'attempts',
    'sessions',
    'notes',
    'bookmarks',
    'stories',
    'interviews',
    'guidedCompleted',
  ]) {
    if (!Array.isArray(data[key])) throw new Error('Invalid progress collection: ' + key);
  }
  for (const key of ['lessons', 'drafts', 'reviews']) {
    if (!data[key] || typeof data[key] !== 'object' || Array.isArray(data[key])) {
      throw new Error('Invalid progress field: ' + key);
    }
  }
  for (const item of data['attempts'] as unknown[]) {
    if (!item || typeof item !== 'object') throw new Error('Invalid attempt.');
    const row = item as Record<string, unknown>;
    if (
      typeof row['challengeId'] !== 'string' ||
      typeof row['code'] !== 'string' ||
      typeof row['at'] !== 'string' ||
      typeof row['submitted'] !== 'boolean' ||
      typeof row['verified'] !== 'boolean' ||
      typeof row['passed'] !== 'number' ||
      typeof row['total'] !== 'number' ||
      !row['result']
    )
      throw new Error('Invalid attempt fields.');
  }
  for (const item of data['sessions'] as unknown[]) {
    const row = item as Record<string, unknown> | null;
    if (
      !row ||
      typeof row['id'] !== 'string' ||
      typeof row['at'] !== 'string' ||
      typeof row['durationSeconds'] !== 'number' ||
      row['durationSeconds'] < 0
    ) {
      throw new Error('Invalid study session.');
    }
  }
  for (const item of data['notes'] as unknown[]) {
    const row = item as Record<string, unknown> | null;
    if (
      !row ||
      typeof row['id'] !== 'string' ||
      typeof row['title'] !== 'string' ||
      typeof row['body'] !== 'string' ||
      !Array.isArray(row['tags'])
    )
      throw new Error('Invalid note.');
  }
  for (const [id, item] of Object.entries(data['lessons'] as Record<string, unknown>)) {
    const row = item as Record<string, unknown> | null;
    if (
      !id ||
      !row ||
      !['Not started', 'In progress', 'Needs review', 'Completed', 'Mastered'].includes(
        String(row['status']),
      )
    ) {
      throw new Error('Invalid lesson status.');
    }
  }
  if (data['questionProgress'] !== undefined) {
    if (
      !data['questionProgress'] ||
      typeof data['questionProgress'] !== 'object' ||
      Array.isArray(data['questionProgress'])
    )
      throw new Error('Invalid question progress.');
    for (const item of Object.values(data['questionProgress'] as Record<string, unknown>)) {
      const row = item as Record<string, unknown> | null;
      if (
        !row ||
        !['Unseen', 'Practiced', 'Needs review', 'Confident'].includes(String(row['status'])) ||
        typeof row['updatedAt'] !== 'string'
      )
        throw new Error('Invalid question progress fields.');
    }
  }
  for (const code of Object.values(data['drafts'] as Record<string, unknown>)) {
    if (typeof code !== 'string' || code.length > 100_000)
      throw new Error('Invalid or oversized draft.');
  }

  const record = (item: unknown): Record<string, unknown> => {
    if (!item || typeof item !== 'object' || Array.isArray(item))
      throw new Error('Invalid progress record.');
    return item as Record<string, unknown>;
  };
  const strings = (item: unknown): boolean =>
    Array.isArray(item) && item.every((value) => typeof value === 'string');
  const date = (item: unknown): boolean =>
    typeof item === 'string' && Number.isFinite(Date.parse(item));
  const number = (item: unknown): boolean =>
    typeof item === 'number' && Number.isFinite(item) && item >= 0;
  for (const item of Object.values(data['reviews'] as Record<string, unknown>)) {
    const row = record(item);
    if (
      typeof row['cardId'] !== 'string' ||
      !date(row['due']) ||
      !number(row['intervalDays']) ||
      !number(row['ease']) ||
      !number(row['repetitions']) ||
      !Array.isArray(row['history'])
    )
      throw new Error('Invalid review schedule.');
    for (const entry of row['history']) {
      const history = record(entry);
      if (
        !date(history['at']) ||
        !['Again', 'Hard', 'Good', 'Easy'].includes(String(history['rating']))
      )
        throw new Error('Invalid review history.');
    }
  }
  for (const item of data['bookmarks'] as unknown[]) {
    const row = record(item);
    if (
      typeof row['id'] !== 'string' ||
      !['lesson', 'challenge', 'question'].includes(String(row['kind'])) ||
      !date(row['at'])
    )
      throw new Error('Invalid bookmark.');
  }
  for (const item of data['stories'] as unknown[]) {
    const row = record(item);
    if (
      !['id', 'title', 'situation', 'task', 'action', 'result', 'reflection'].every(
        (key) => typeof row[key] === 'string',
      ) ||
      !date(row['updatedAt'])
    )
      throw new Error('Invalid STAR story.');
  }
  for (const item of data['notes'] as unknown[]) {
    const row = record(item);
    if (
      !strings(row['tags']) ||
      !date(row['updatedAt']) ||
      (row['linkedId'] !== null && typeof row['linkedId'] !== 'string')
    )
      throw new Error('Invalid note metadata.');
  }
  for (const item of data['interviews'] as unknown[]) {
    const row = record(item);
    const config = record(row['config']);
    if (
      typeof row['id'] !== 'string' ||
      !date(row['at']) ||
      !number(row['durationSeconds']) ||
      !strings(row['challengeIds']) ||
      !strings(row['skipped']) ||
      typeof row['completed'] !== 'boolean' ||
      (row['questionIds'] !== undefined && !strings(row['questionIds']))
    )
      throw new Error('Invalid interview session.');
    if (
      typeof config['name'] !== 'string' ||
      ![15, 30, 45, 60, 120].includes(Number(config['minutes'])) ||
      !['Easy', 'Medium', 'Hard'].includes(String(config['difficulty'])) ||
      !strings(config['categories']) ||
      !number(config['questions']) ||
      !number(config['challenges']) ||
      !['englishOnly', 'autocomplete', 'hideHints'].every((key) => typeof config[key] === 'boolean')
    )
      throw new Error('Invalid interview configuration.');
    if (
      !Object.values(record(row['answers'])).every((value) => typeof value === 'string') ||
      !Object.values(record(row['ratings'])).every(
        (value) => typeof value === 'number' && value >= 1 && value <= 5,
      )
    )
      throw new Error('Invalid interview answers or ratings.');
  }
  if (!strings(data['guidedCompleted'])) throw new Error('Invalid guided checklist collection.');
  return { ...EMPTY_PROGRESS(), ...structuredClone(data) } as unknown as UserProgress;
}

export class IndexedDbStudyRepository implements StudyRepository {
  private connection: Promise<IDBDatabase> | undefined;
  constructor(private readonly databaseName = 'frontend-interview-lab') {}

  private open(): Promise<IDBDatabase> {
    this.connection ??= new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') {
        reject(new Error('IndexedDB is unavailable.'));
        return;
      }
      const request = indexedDB.open(this.databaseName, 1);
      request.onupgradeneeded = () => request.result.createObjectStore('documents');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error ?? new Error('Could not open study storage.'));
      request.onblocked = () => reject(new Error('Storage upgrade blocked by another tab.'));
    });
    return this.connection;
  }

  async load(): Promise<UserProgress> {
    const database = await this.open();
    return new Promise((resolve, reject) => {
      const request = database
        .transaction('documents', 'readonly')
        .objectStore('documents')
        .get('progress');
      request.onsuccess = () => {
        try {
          resolve(request.result ? parseProgress(request.result) : EMPTY_PROGRESS());
        } catch (error) {
          reject(error);
        }
      };
      request.onerror = () => reject(request.error);
    });
  }

  async save(progress: UserProgress): Promise<void> {
    const database = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction('documents', 'readwrite');
      transaction.objectStore('documents').put(structuredClone(progress), 'progress');
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error ?? new Error('Study save was aborted.'));
    });
  }
}
