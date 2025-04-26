// src/services/stats.service.ts
import { Injectable } from '@angular/core';
import { QuizResult } from 'src/models/quiz-result.model';
import { UserService } from './user-service.service';

@Injectable({
  providedIn: 'root'
})
export class StatsService {
  private results: QuizResult[] = [];

  constructor(private userService: UserService) {
    this.loadSavedResults();
  }

  recordAnswer(quizId: string, questionId: string, isCorrect: boolean, responseTime: number): void {
    const result: QuizResult = {
      quizId,
      questionId,
      isCorrect,
      responseTime,
      date: new Date(),
      timestamp: Date.now(), 
      userId: this.userService.getCurrentUserId()
    };
    
    this.results.push(result);
    this.saveResults();
  }

  getUserStats(userId: string) {
    return {
      overall: this.getOverallStats(),
      byQuiz: this.getStatsByQuiz(),
      recentHistory: this.getRecentHistory(5)
    };
  }

  private getOverallStats() {
    const total = this.results.length;
    const correct = this.results.filter(r => r.isCorrect).length;
    
    return {
      totalQuestions: total,
      correctAnswers: correct,
      accuracy: total ? correct / total : 0,
      averageTime: total ? 
                  this.results.reduce((sum, r) => sum + r.responseTime, 0) / total : 0
    };
  }

  private getStatsByQuiz() {
    const quizIds = [...new Set(this.results.map(r => r.quizId))];
    return quizIds.map(quizId => {
      const quizResults = this.results.filter(r => r.quizId === quizId);
      const correct = quizResults.filter(r => r.isCorrect).length;
      
      return {
        quizId,
        total: quizResults.length,
        correct,
        accuracy: quizResults.length ? correct / quizResults.length : 0
      };
    });
  }

  private getRecentHistory(limit: number) {
    return [...this.results]
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, limit);
  }

  private saveResults() {
    localStorage.setItem('quizResults', JSON.stringify(this.results));
  }

  private loadSavedResults() {
    const saved = localStorage.getItem('quizResults');
    if (saved) {
      this.results = JSON.parse(saved);
    }
  }

  getQuizStats(userId: string) {
    const userResults = this.results.filter(r => r.userId === userId);
    const quizIds = [...new Set(userResults.map(r => r.quizId))];
    
    return quizIds.map(quizId => {
      const quizResults = userResults.filter(r => r.quizId === quizId);
      const correct = quizResults.filter(r => r.isCorrect).length;
      
      return {
        quizId,
        totalQuestions: quizResults.length,
        correctAnswers: correct,
        accuracy: quizResults.length ? correct / quizResults.length : 0,
        lastAttempt: quizResults.length ? 
                   new Date(Math.max(...quizResults.map(r => r.timestamp))) : null
      };
    });
  }

}