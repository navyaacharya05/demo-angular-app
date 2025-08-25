import { Component, OnInit } from '@angular/core';

@Component({
  //selector: 'app-user-list',
  //selector: '[app-user-list]',
  selector: '.app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  allowNewUser = false;
  userCreatedStatus = 'No User is Created';
  userName: string = '';

  constructor() {
    setTimeout(() => {
      this.allowNewUser = true;
    }, 3000);
  }

  ngOnInit(): void {

  }

  changUserCreatedStatus() {
    this.userCreatedStatus = 'User is Created';
  }

  onUpdateUser(event: Event) {
    this.userName = (event.target as HTMLInputElement).value;
  }
}
