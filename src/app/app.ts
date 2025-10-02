import { Component } from '@angular/core';
import { UsersTableComponent } from './features/users/ui/users-table/users-table.component';

@Component({
  selector: 'app-root',
  imports: [UsersTableComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'users-table';
}
