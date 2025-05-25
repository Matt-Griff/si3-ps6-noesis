import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Quiz } from 'src/models/quiz.model';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.scss'
})
export class QuizComponent implements OnInit{

  @Input()
  quiz!: Quiz;

  @Input()
  clickable: boolean = true;

  @Output()
  selected: EventEmitter<Quiz> = new EventEmitter<Quiz>();
  
  constructor(){

  }

  ngOnInit(): void {
  }

  clickSelected(){
    if(!this.clickable){
      return;
    }
    this.selected.emit(this.quiz);
  }

}
