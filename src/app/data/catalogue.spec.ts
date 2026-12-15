import { describe, it, expect } from 'vitest';
import * as ts from 'typescript';
import { CHALLENGES, LESSONS, MODULES, QUESTIONS, FLASHCARDS } from './catalogue';
describe('Original learning content integrity', () => {
  it('contains complete original lessons and at least 150 questions', () => {
    expect(LESSONS.length).toBeGreaterThanOrEqual(150);
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(150);
    expect(new Set(LESSONS.map((item) => item.id)).size).toBe(LESSONS.length);
    expect(new Set(QUESTIONS.map((item) => item.id)).size).toBe(QUESTIONS.length);
    for (const lesson of LESSONS) {
      expect(lesson.paragraphs.join(' ').length).toBeGreaterThan(100);
      expect(lesson.examples[0]?.code.length).toBeGreaterThan(15);
      expect(lesson.seniorAnswer.length).toBeGreaterThan(100);
      expect(lesson.references.length).toBeGreaterThan(0);
    }
    expect(FLASHCARDS.length).toBe(QUESTIONS.length);
  });
  it('supplies explicit input/return types and readable solutions for every function exercise', () => {
    for (const challenge of CHALLENGES.filter((c) => c.mode === 'function')) {
      expect(challenge.language).toBe('typescript');
      const file = ts.createSourceFile(
        'starter.ts',
        challenge.starter,
        ts.ScriptTarget.Latest,
        true,
      );
      const solve = file.statements.find(
        (node): node is ts.FunctionDeclaration =>
          ts.isFunctionDeclaration(node) && node.name?.text === 'solve',
      )!;
      expect(solve.type).toBeDefined();
      for (const parameter of solve.parameters) expect(parameter.type).toBeDefined();
      expect(challenge.starterJavascript).toContain('@returns');
      const javascript = ts.createSourceFile(
        'starter.js',
        challenge.starterJavascript!,
        ts.ScriptTarget.Latest,
        true,
        ts.ScriptKind.JS,
      );
      const javascriptSolve = javascript.statements.find(
        (node): node is ts.FunctionDeclaration =>
          ts.isFunctionDeclaration(node) && node.name?.text === 'solve',
      )!;
      expect(ts.getJSDocReturnType(javascriptSolve)).toBeDefined();
      for (const parameter of javascriptSolve.parameters)
        expect(ts.getJSDocType(parameter)).toBeDefined();
      for (const solution of [
        challenge.basic,
        challenge.optimized,
        ...(challenge.variants ?? []),
      ]) {
        expect(solution.code.split('\n').length).toBeGreaterThan(3);
        expect(solution.javascriptCode).toContain('@returns');
        expect(solution.code.split('\n').every((line) => line.length < 250)).toBe(true);
        expect(solution.explanationEs?.length).toBeGreaterThan(50);
      }
    }
  });
  it('has 15 populated modules with valid prerequisite and lesson references', () => {
    expect(MODULES).toHaveLength(15);
    for (const module of MODULES) {
      expect(module.lessonIds.length).toBeGreaterThan(0);
      for (const id of module.lessonIds)
        expect(LESSONS.some((lesson) => lesson.id === id)).toBe(true);
      for (const id of module.prerequisites)
        expect(MODULES.some((item) => item.id === id)).toBe(true);
    }
  });
  it('includes the 45 required challenge contracts and complete executable or guided material', () => {
    const titles = [
      'Find Duplicate Elements',
      'Remove Duplicate Elements',
      'Reverse a String',
      'Reverse an Array',
      'Count Character Occurrences',
      'First Non-Repeating Character',
      'Find the Second Largest Number',
      'Valid Palindrome',
      'Valid Anagram',
      'Two Sum',
      'Group Objects by Property',
      'Flatten Nested Arrays',
      'Merge Arrays of Objects by ID',
      'Remove Duplicate Objects by ID',
      'Sort and Filter Objects',
      'Implement Array.map',
      'Implement Array.filter',
      'Implement Array.reduce',
      'Deep Clone',
      'Deep Equality',
      'Implement Debounce',
      'Implement Throttle',
      'Implement Promise.all',
      'Implement Memoization',
      'Implement Curry',
      'Predict Event Loop Output',
      'Retry a Failed API Request',
      'Implement an EventEmitter',
      'Build a Registration Form',
      'Password Confirmation Validator',
      'Consume and Display API Data',
      'Search Autocomplete',
      'Dynamic Table with Totals',
      'Parallel HTTP Requests with forkJoin',
      'Predict RxJS Output',
      'Shopping Cart with Signals',
      'Shared Component State',
      'HTTP Authentication Interceptor',
      'Pagination and Sorting',
      'Loading, Error and Empty States',
      'Maximum Subarray',
      'Valid Parentheses',
      'Binary Search',
      'Longest Substring Without Repeating Characters',
      'Merge Sorted Arrays',
    ];
    const grouped = CHALLENGES.find((c) => c.id === 'group-objects-by-property')!;
    expect(Object.hasOwn(grouped.tests[3]!.expected as object, '__proto__')).toBe(true);
    for (const title of titles) expect(CHALLENGES.some((item) => item.title === title)).toBe(true);
    expect(new Set(CHALLENGES.map((item) => item.id)).size).toBe(CHALLENGES.length);
    for (const challenge of CHALLENGES) {
      expect(challenge.optimized.code.length).toBeGreaterThan(30);
      expect(challenge.description.length).toBeGreaterThan(50);
      if (challenge.mode === 'function') expect(challenge.tests.length).toBeGreaterThanOrEqual(3);
      else expect(challenge.rubric?.length).toBeGreaterThanOrEqual(3);
    }
  });
});
