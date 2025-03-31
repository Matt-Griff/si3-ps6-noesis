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

  @Output()
  selected: EventEmitter<Quiz> = new EventEmitter<Quiz>();
  
  constructor(){
    console.log(this.quiz)
  }

  ngOnInit(): void {
  }

  clickSelected(){
    this.selected.emit(this.quiz);
  }

}
