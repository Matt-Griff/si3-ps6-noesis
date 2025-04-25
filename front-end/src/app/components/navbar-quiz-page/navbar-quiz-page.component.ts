import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Quiz } from 'src/models/quiz.model';
import { QuizCreationService } from 'src/services/quiz-creation.service';

@Component({
    selector: 'app-navbar-quiz-page',
    templateUrl: './navbar-quiz-page.component.html',
    styleUrls: ['./navbar-quiz-page.component.scss']
    })

export class NavbarQuizPage implements OnInit{

    public isAdmin: boolean = false;
    public isLoggedIn: boolean = true;
    public profilePicture: string = "";
    private navbarRouter: Router;
    private quizCreationService: QuizCreationService;

    constructor(private router: Router, private creationService: QuizCreationService) {
        this.navbarRouter = router;
        this.quizCreationService = creationService;
    }

    ngOnInit(): void {
        this.isAdmin = localStorage.getItem('isAdmin') === 'true';
        this.isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        this.profilePicture = localStorage.getItem('profilePicture') ?? './assets/utilisateur.png';
        console.log(this.creationService.temporaryQuizzes);
    }

    logout() {
        if(this.isAdmin) {
            localStorage.setItem('isAdmin', 'false');
        } else {
            localStorage.setItem('isAdmin', 'true');
        }
        //localStorage.setItem('isLoggedIn', 'false');
        localStorage.removeItem('userId');
        localStorage.removeItem('profilePicture');
        
        this.navbarRouter.navigate(['/homepage']).then(() => {
            window.location.reload();
        });
    }

    goToProfileSelection() {
        this.navbarRouter.navigate(['/profile-selection']);
    }

    goToHome() {
        this.navbarRouter.navigate(['/homepage']);
    }

    goToQuizCreation() {
        let quiz: Quiz = this.quizCreationService.createNewQuiz();
        this.quizCreationService.addTemporaryQuiz(quiz);
        this.navbarRouter.navigate(['/quiz-creation'], 
            {state : { quizIndex: quiz.id }}
        );
    }
}

