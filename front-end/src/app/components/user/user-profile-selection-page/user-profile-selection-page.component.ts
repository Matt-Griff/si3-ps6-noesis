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
  private allUsers: User[] = [];
  public searchTerm: string = '';

  constructor(private userService: UserService) {
    this.userList = userService.getUsers();
    this.userService.users$.subscribe(users => {
      this.userList = users;
    });
  }

  ngOnInit(): void {
    this.allUsers = this.userService.getUsers();
    this.userList = [...this.allUsers];

    this.userService.users$.subscribe(users => {
      this.allUsers = users;
      this.filterUsers();
    });
  }

  filterUsers(): void {
  const term = this.searchTerm.toLowerCase().trim();

  this.userList = this.allUsers.filter(user =>
    user.surname.toLowerCase().includes(term) ||
    user.firstName.toLowerCase().includes(term)
  );
}



}
