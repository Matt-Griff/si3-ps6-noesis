import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Question } from 'src/models/question.model';

@Component({
  selector: 'app-onglet-indice',
  templateUrl: './ongletIndice.component.html',
  styleUrls: ['./ongletIndice.component.scss']
})
export class ongletIndice implements OnInit {

  @Input() question!: Question;

  @ViewChild('indiceToggle') indiceToggleRef!: ElementRef<HTMLInputElement>;

  constructor() {}

  ngOnInit(): void {}

  resetIndiceToggle(): void {
    if (this.indiceToggleRef?.nativeElement) {
      this.indiceToggleRef.nativeElement.checked = false;
    }
  }
}
