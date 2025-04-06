import { Component, OnInit } from '@angular/core';
import { User } from 'src/models/user.model';
import { UserService } from 'src/services/user-service.service';

@Component({
  selector: 'app-user-profile-selection-page',
  templateUrl: './user-profile-selection-page.component.html',
  styleUrl: './user-profile-selection-page.component.scss'
})
export class UserProfileSelectionPageComponent implements OnInit {

  public userList: User[];
  private userService: UserService;
  constructor(userService: UserService) {
    this.userService = userService;
    this.userList = userService.getUsers();
  }

  ngOnInit(): void {
  
  }


}
