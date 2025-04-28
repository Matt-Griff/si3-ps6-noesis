import { Injectable } from '@angular/core';
import { QuizResult } from 'src/models/quiz-result.model';
import { UserService } from './user-service.service';
import { forkJoin, Subject } from 'rxjs';
import { Observable, of } from 'rxjs';
import { Difficulty } from 'src/models/question.model';


@Injectable({
  providedIn: 'root'
})
export class StatsService {
  private results: QuizResult[] = [];
  statsUpdated = new Subject<void>();
  private quizzes: any[] = [];

  constructor(private userService: UserService) {
    this.loadSavedResults();
  }

  getCurrentUserId(): string {
    return this.userService.getCurrentUserId();
  }
  
  recordAnswer(quizId: string, questionId: string, isCorrect: boolean, responseTime: number, difficulty: Difficulty, hintUsed: boolean): void {
    const userId = this.userService.getCurrentUserId();
    const roundId = this.getGamesPlayed(userId); 

    let result = this.results.find(r => 
      r.userId === userId && r.quizId === quizId && r.questionId === questionId && r.roundId === roundId
    );
    
    if (result) {
      result.attempts += 1;
    } else {
      result = {
        quizId,
        questionId,
        isCorrect,
        responseTime,
        date: new Date(),
        timestamp: Date.now(),
        userId,
        attempts: 1,
        roundId ,
        difficulty,
        hintUsed
      };
      this.results.push(result);
    }

    result.isCorrect = isCorrect;

    this.saveResults();
    this.statsUpdated.next();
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

  private loadQuizzes(): void {
    const savedQuizzes = localStorage.getItem('quizzes');
    if (savedQuizzes) {
      this.quizzes = JSON.parse(savedQuizzes);
    }
  }

  getQuizById(id: string): Observable<any> {
    const quiz = this.quizzes.find(q => q.id === id);
    return of(quiz);
  }
  


  getQuizStats(userId: string) {
    const userResults = this.getUserResults(userId);
    return this.calculateQuizStats(userResults);
  }

  clearUserStats(userId: string): void {
    this.results = this.results.filter(r => r.userId !== userId);
    this.saveResults();
    this.statsUpdated.next();
    this.setGamesPlayed(userId, 0);
    console.log('Stats réinitialisées pour:', userId); // Debug
  }

  getUserResults(userId: string): QuizResult[] {
    return this.results.filter(r => r.userId === userId);
  }

  calculateOverallStats(results: QuizResult[], userId?: string) {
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

  calculateQuizStats(results: QuizResult[]) {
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


  getGamesPlayed(userId: string): number {
    const key = `gamesPlayed${userId}`;
    const value = localStorage.getItem(key);
    return value ? parseInt(value, 10) : 0;
  }
  
  private setGamesPlayed(userId: string, count: number): void {
    const key = `gamesPlayed${userId}`;
    localStorage.setItem(key, count.toString());
  }

  getQuizDetailsByRound(userId: string, quizId: string): Observable<any> {
    const userResults = this.results.filter(r => r.userId === userId && r.quizId === quizId);
    
    const groupedByRound: { [roundId: number]: QuizResult[] } = userResults.reduce((acc, result) => {
      if (!acc[result.roundId]) {
        acc[result.roundId] = [];
      }
      acc[result.roundId].push(result);
      return acc;
    }, {} as { [roundId: number]: QuizResult[] });
  
    console.log('Résultats groupés par round:', groupedByRound);
    return of(groupedByRound);
  }
  
  


  getQuizDetails(userId: string, quizId: string): Observable<any[]> {
    const userResults = this.results.filter(r => r.userId === userId && r.quizId === quizId);
    
    const details = userResults.map(result => {
      return {
        questionId: result.questionId,
        attempts: result.attempts,
        isCorrect: result.isCorrect,
        responseTime: result.responseTime,
        timestamp: result.timestamp
      };
    });
  
    console.log("Détails du quiz", details); 
    return of(details);
  }
  
  
getDetailedQuizStats(userId: string, quizId: string): Observable<any> {
  const userResults = this.getUserResults(userId);
  
  return forkJoin({
    details: this.getQuizDetails(userId, quizId),
    quizStats: of(this.calculateQuizStats(userResults).find(q => q.quizId === quizId)),
    overallStats: of(this.calculateOverallStats(userResults, userId))
  });
}

  
  
}