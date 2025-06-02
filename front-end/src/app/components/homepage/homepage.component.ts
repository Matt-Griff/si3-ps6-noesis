import { Component } from '@angular/core';
import { UserService } from 'src/services/user-service.service';

@Component({
  selector: 'app-homepage',
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.scss'
})
export class HomepageComponent {
  
  public isAdmin: boolean = false; 

  constructor(public UserService: UserService) { 

  }

  ngOnInit() {
    if(localStorage.getItem("isAdmin") === "true") {
      this.isAdmin = true;
    } else {
      this.isAdmin = false;
    }
  }



}

