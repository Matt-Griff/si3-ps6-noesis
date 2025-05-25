import { Injectable } from '@angular/core';
import { QuizResult } from 'src/models/quiz-result.model';
import { UserService } from './user-service.service';
import { forkJoin, Subject } from 'rxjs';
import { Observable, of } from 'rxjs';
import { Difficulty } from 'src/models/question.model';
import { QuizAttempt } from 'src/models/stats/quiz-attempt.model';
import { QuizAttemptStats } from 'src/models/stats/quiz-attempt-stats.model';
import { serverUrl } from 'src/config/server.config';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class StatsService {
  private results: QuizResult[] = [];
  statsUpdated = new Subject<void>();
  private quizzes: any[] = [];

  private quizId = "0"; // Variable pour stocker l'ID du quiz en cours
  private quizAttempts!: QuizAttempt;
  private overAllStats!: QuizAttemptStats;
  private serverUrl = serverUrl + '/quiz-attempts';

  constructor(private userService: UserService, private http: HttpClient) {
    this.loadSavedResults();
  }

  getCurrentUserId(): number {
    return this.userService.getCurrentUserId();
  }
  
  recordAnswer(quizId: string, questionId: string, isCorrect: boolean, responseTime: number, difficulty: Difficulty, hintUsed: boolean): void {
    if(this.quizId != quizId){
      this.quizId = quizId;
      this.overAllStats = {
        avgTimePerQuestion: 0,
        avgNumberOfAttempsPerQuestion: 0,
        avgInteractionRemindersPerQuestion: 0,
        avgScore: 0,
        avgRemovedAnswers: 0,
        hintRate: 0,
        skipRate: 0
      };
    }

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

      // Mise à jour des statistiques globales
      this.overAllStats.avgTimePerQuestion += responseTime;
      this.overAllStats.avgNumberOfAttempsPerQuestion += 1; 
      this.overAllStats.avgInteractionRemindersPerQuestion += hintUsed ? 1 : 0;
      this.overAllStats.avgRemovedAnswers += 0; 
      this.overAllStats.hintRate += hintUsed ? 1 : 0;
      this.overAllStats.skipRate += isCorrect ? 0 : 1; 

    }

    result.isCorrect = isCorrect;

    this.saveResults();
    this.statsUpdated.next();
}

  

  getUserStats(userId: number) {
    const userResults = this.getUserResults(userId);
    return {
      overall: this.calculateOverallStats(userResults, userId),
      byQuiz: this.calculateQuizStats(userResults),
      recentHistory: this.getRecentHistory(userResults, 5)
    };
  }

  incrementGamesPlayed(userId: number) {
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
  


  getQuizStats(userId: number) {
    const userResults = this.getUserResults(userId);
    return this.calculateQuizStats(userResults);
  }

  clearUserStats(userId: number): void {
    this.results = this.results.filter(r => r.userId !== userId);
    this.saveResults();
    this.statsUpdated.next();
    this.setGamesPlayed(userId, 0);
    console.log('Stats réinitialisées pour:', userId); // Debug
  }

  getUserResults(userId: number): QuizResult[] {
    return this.results.filter(r => r.userId === userId);
  }

  calculateOverallStats(results: QuizResult[], userId?: number) {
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


  getGamesPlayed(userId: number): number {
    const key = `gamesPlayed${userId}`;
    const value = localStorage.getItem(key);
    return value ? parseInt(value, 10) : 0;
  }
  
  private setGamesPlayed(userId: number, count: number): void {
    const key = `gamesPlayed${userId}`;
    localStorage.setItem(key, count.toString());
  }

  getQuizDetailsByRound(userId: number, quizId: string): Observable<any> {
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
  
  


  getQuizDetails(userId: number, quizId: string): Observable<any[]> {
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
  
  
  getDetailedQuizStats(userId: number, quizId: string): Observable<any> {
    const userResults = this.getUserResults(userId);
    
    return forkJoin({
      details: this.getQuizDetails(userId, quizId),
      quizStats: of(this.calculateQuizStats(userResults).find(q => q.quizId === quizId)),
      overallStats: of(this.calculateOverallStats(userResults, userId))
    });
  }


  sendStats(quizId : string): void {
    this.makeData(quizId);
    this.http.post<QuizAttempt>(this.serverUrl, this.quizAttempts).subscribe({
      next: (response) => {
        console.log('Quiz attempt saved:', response);
        this.quizAttempts = response; // Update the quizAttempts with the response
      },
      error: (error) => {
        console.error('Error saving quiz attempt:', error);
      }
    });
  }

  private makeData(quizId : string){
    this.quizAttempts.id = 1;
    this.quizAttempts.userId = this.getCurrentUserId();
    this.quizAttempts.quizId = parseInt(quizId);
    this.quizAttempts.date = new Date();
    let currentUserId = this.getCurrentUserId();
    this.quizAttempts.globalStats = this.overAllStats;
    this.quizAttempts.questionStats = this.results
      .filter(r => r.userId === currentUserId && r.quizId === quizId)
      .map(r => ({
        id: 1, // Changed in the backend
        questionId: Number(r.questionId),
        time: r.responseTime,
        hintUsed: r.hintUsed,
        interactionReminderUsage: 0,
        numberOfFails: r.attempts - 1,
        skip: !r.isCorrect
      }));
  }
  
  
}