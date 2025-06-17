import {
  Component,
  inject,
  input,
  Input,
  InputSignal,
  OnInit,
} from '@angular/core';
import { Router } from '@angular/router';
import { QuizResult } from 'src/models/quiz-result.model';
import { Quiz } from 'src/models/quiz.model';
import { QuizAttempt } from 'src/models/stats/quiz-attempt.model';
import { User } from 'src/models/user.model';
import { QuizService } from 'src/services/quiz-service.service';

@Component({
  selector: 'app-user-stats-history',
  templateUrl: './user-stats-history.component.html',
  styleUrls: ['./user-stats-history.component.scss'],
})
export class UserStatsHistoryComponent implements OnInit {
  public userQuizAttempts: InputSignal<QuizAttempt[]> =
    input.required<QuizAttempt[]>();
  public user: InputSignal<User> = input.required<User>();
  private quizDetailRouter: Router;
  public quizzes: Quiz[] = [];
  public attemptsWithQuizName: (QuizAttempt & { quizName: string })[] = [];
  private quizService = inject(QuizService);
  public sortKey: string | null = null;
  public sortAsc: boolean = true;
  constructor(private router: Router) {
    this.quizDetailRouter = router;
  }

  ngOnInit() {
    this.quizService.quizzes$.subscribe((quizzes: Quiz[]) => {
      this.quizzes = quizzes;
      this.updateAttemptsWithQuizName();
    });
  }

  private updateAttemptsWithQuizName() {
    const attempts = this.userQuizAttempts();
    this.attemptsWithQuizName = attempts.map((attempt) => {
      const quiz = this.quizzes.find(
        (q) => q.id.toString() === attempt.quizId.toString()
      );
      return {
        ...attempt,
        quizName: quiz ? quiz.name : 'Quiz inconnu',
      };
    });
  }

  public onSort(key: string) {
    if (this.sortKey === key) {
      this.sortAsc = !this.sortAsc;
    } else {
      this.sortKey = key;
      this.sortAsc = true;
    }

    this.attemptsWithQuizName.sort((a, b) => {
      const aValue = this.getNestedValue(a, key);
      const bValue = this.getNestedValue(b, key);

      if (aValue < bValue) return this.sortAsc ? -1 : 1;
      if (aValue > bValue) return this.sortAsc ? 1 : -1;
      return 0;
    });
  }

  private getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((acc, part) => acc?.[part], obj);
  }

  public getSortIcon(columnKey: string): string {
    if (this.sortKey !== columnKey) return '';
    return this.sortAsc ? '▲' : '▼';
  }

  goToQuizDetails(quizId: number, quizAttemptId: number) {
    this.quizDetailRouter.navigate([
      '/statistiques/accueilli/' +
        this.user().id +
        '/quiz/' +
        quizId +
        '/attempt/' +
        quizAttemptId,
    ]);
  }
}
