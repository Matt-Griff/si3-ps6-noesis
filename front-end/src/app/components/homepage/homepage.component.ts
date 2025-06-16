import { Component } from '@angular/core';
import { UserService } from 'src/services/user-service.service';

@Component({
  selector: 'app-homepage',
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.scss'
})
export class HomepageComponent {
  
  public isAdmin: boolean = true; 

  constructor(public UserService: UserService) { 

  }

  ngOnInit() {
    if(localStorage.getItem('isAdmin') === null) {
      localStorage.setItem('isAdmin', 'true');
      this.isAdmin = true;
    } else {
      this.isAdmin = localStorage.getItem('isAdmin') === 'true';
    }
  }



}

