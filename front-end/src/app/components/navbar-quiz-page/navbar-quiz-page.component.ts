import { Component, NgModule, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    selector: 'app-navbar-quiz-page',
    templateUrl: './navbar-quiz-page.component.html',
    styleUrls: ['./navbar-quiz-page.component.scss']
    })

export class navbarQuizPage implements OnInit{
    constructor(private router: Router) {}
    ngOnInit(): void {}

    handleClickHome() {
        this.router.navigate(['/']);
    }
}

