import { Injectable } from '@angular/core';
import { QuizResult } from 'src/models/quiz-result.model';
import { UserService } from './user-service.service';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StatsService {
  private results: QuizResult[] = [];
  statsUpdated = new Subject<void>();

  constructor(private userService: UserService) {
    this.loadSavedResults();
  }

  recordAnswer(quizId: string, questionId: string, isCorrect: boolean, responseTime: number): void {
    const userId = this.userService.getCurrentUserId();
    const result: QuizResult = {
      quizId,
      questionId,
      isCorrect,
      responseTime,
      date: new Date(),
      timestamp: Date.now(), 
      userId
    };
    
    this.results.push(result);
    this.saveResults();
    this.statsUpdated.next();
    
    console.log('Réponse enregistrée:', result); // Debug
  }

  getUserStats(userId: string) {
    const userResults = this.getUserResults(userId);
    return {
      overall: this.calculateOverallStats(userResults, userId),
      byQuiz: this.calculateQuizStats(userResults),
      recentHistory: this.getRecentHistory(userResults, 5)
    };
  }

  incrementGamesPlayed(userId: string) {
    const gamesPlayed = this.getGamesPlayed(userId);
    this.setGamesPlayed(userId, gamesPlayed + 1);
    this.statsUpdated.next();
  }
  


  getQuizStats(userId: string) {
    const userResults = this.getUserResults(userId);
    return this.calculateQuizStats(userResults);
  }

  clearUserStats(userId: string): void {
    this.results = this.results.filter(r => r.userId !== userId);
    this.saveResults();
    this.statsUpdated.next();
    console.log('Stats réinitialisées pour:', userId); // Debug
  }

  private getUserResults(userId: string): QuizResult[] {
    return this.results.filter(r => r.userId === userId);
  }

  private calculateOverallStats(results: QuizResult[], userId?: string) {
    const total = results.length;
    const correct = results.filter(r => r.isCorrect).length;
    
    return {
      totalQuestions: total,
      correctAnswers: correct,
      accuracy: total ? correct / total : 0,
      averageTime: total ? 
                  results.reduce((sum, r) => sum + r.responseTime, 0) / total : 0,
      gamesPlayed: userId ? this.getGamesPlayed(userId):0
    };
  }

  private calculateQuizStats(results: QuizResult[]) {
    const quizIds = [...new Set(results.map(r => r.quizId))];
    return quizIds.map(quizId => {
      const quizResults = results.filter(r => r.quizId === quizId);
      const correct = quizResults.filter(r => r.isCorrect).length;
      
      return {
        quizId,
        totalQuestions: quizResults.length,
        correctAnswers: correct,
        accuracy: quizResults.length ? correct / quizResults.length : 0
      };
    });
  }

  

  private getRecentHistory(results: QuizResult[], limit: number) {
    return [...results]
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, limit);
  }

  private saveResults() {
    localStorage.setItem('quizResults', JSON.stringify(this.results));
    console.log('Sauvegarde:', this.results); // Debug
  }

  private loadSavedResults() {
    const saved = localStorage.getItem('quizResults');
    this.results = saved ? JSON.parse(saved) : [];
    console.log('Chargement initial:', this.results); // Debug
  }


  private getGamesPlayed(userId: string): number {
    const key = `gamesPlayed${userId}`;
    const value = localStorage.getItem(key);
    return value ? parseInt(value, 10) : 0;
  }
  
  private setGamesPlayed(userId: string, count: number): void {
    const key = `gamesPlayed${userId}`;
    localStorage.setItem(key, count.toString());
  }
  
}