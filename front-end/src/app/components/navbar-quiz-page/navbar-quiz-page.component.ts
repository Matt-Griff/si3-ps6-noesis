import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    selector: 'app-navbar-quiz-page',
    templateUrl: './navbar-quiz-page.component.html',
    styleUrls: ['./navbar-quiz-page.component.scss']
    })

export class NavbarQuizPage implements OnInit{

    public isAdmin: boolean = false;
    private isLoggedIn: boolean = false;
    private navbarRouter: Router;

    constructor(private router: Router) {
        this.navbarRouter = router;
    }

    ngOnInit(): void {
        this.isAdmin = localStorage.getItem('isAdmin') === 'true';
    }

    logout() {
        console.log(this.isAdmin);
        if(this.isAdmin) {
            localStorage.setItem('isAdmin', 'false');
        } else {
            localStorage.setItem('isAdmin', 'true');
        }
        localStorage.setItem('isLoggedIn', 'false');
        localStorage.removeItem('userId');
        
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
}

