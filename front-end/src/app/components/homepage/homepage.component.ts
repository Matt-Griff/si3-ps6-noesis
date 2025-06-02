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
    this.isAdmin = this.UserService.getCurrentUser().id == 1; 
  }



}

