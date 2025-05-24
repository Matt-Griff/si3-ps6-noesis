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

  constructor(private userService: UserService) {
    this.userList = userService.getUsers();
    this.userService.users$.subscribe(users => {
      this.userList = users;
    });
  }

  ngOnInit(): void {
  }


}
