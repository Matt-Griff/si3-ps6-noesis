import { Component, Input, NgModule, OnInit } from '@angular/core';
import { Question } from 'src/models/question.model';

@Component({
    selector: 'app-onglet-indice',
    templateUrl: './ongletIndice.component.html',
    styleUrls: ['./ongletIndice.component.scss']
    })

export class ongletIndice implements OnInit{

    @Input() 
    public question!: Question

    constructor() {}
    ngOnInit(): void {}
}

