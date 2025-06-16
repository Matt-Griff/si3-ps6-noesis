import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Quiz } from 'src/models/quiz.model';
import { User } from 'src/models/user.model';
import { QuizCreationService } from 'src/services/quiz-creation.service';
import { UserService } from 'src/services/user-service.service';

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
    public user: User | null = null;

    constructor(private router: Router, private creationService: QuizCreationService, private userService: UserService) {
        this.navbarRouter = router;
        this.quizCreationService = creationService;
    }

    ngOnInit(): void {
        if(localStorage.getItem('isAdmin') === null) {
            localStorage.setItem('isAdmin', 'true');
            this.isAdmin = true;
        } else {
            this.isAdmin = localStorage.getItem('isAdmin') === 'true';
        }
        this.isLoggedIn = true;
        this.profilePicture = localStorage.getItem('profilePicture') ?? './assets/utilisateur.png';
        this.user = this.userService.getCurrentUser()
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
        this.user = this.userService.getCurrentUser()
        this.navbarRouter.navigate(['/homepage']).then(() => {
            window.location.reload();
        });
    }

    goToProfileSelection() {
        this.navbarRouter.navigate(['/profile-selection']);
    }

    goToUserCreation() {
        let user: User = this.userService.createNewUser();
        this.userService.addTemporaryUser(user);
        this.userService.setCurrentUser(user.id);
        this.navbarRouter.navigate(['/user-creation'],
            {state : { userIndex: user.id }}
        );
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

    gotoModifyQuiz(){
        console.log("goToModifyQuiz");
        this.navbarRouter.navigate(['/quiz-modification']);
    }
}

