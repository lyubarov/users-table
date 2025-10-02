import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { map, combineLatest } from 'rxjs';
import { Dialog } from '@angular/cdk/dialog';
import { AddUserModalComponent } from '../add-user-modal/add-user-modal.component';
import { UsersRepository, User } from '../../data-access/users.store';

@Component({
  selector: 'app-users-table',
  imports: [AsyncPipe],
  templateUrl: './users-table.component.html',
  styleUrl: './users-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersTableComponent {
  private repo = inject(UsersRepository);
  private dialog = inject(Dialog);

  users$ = this.repo.users$;

  allActive$ = this.users$.pipe(map((users) => users.every((u) => u.active)));
  canAddUser$ = combineLatest([this.allActive$, this.repo.usersCount$]).pipe(
    map(([allActive, count]) => allActive && count < 5)
  );

  public openAddUserDialog() {
    this.dialog.open(AddUserModalComponent);
  }

  public toggleActive(user: User) {
    this.repo.toggleActive(user.id);
  }

  public trackById(_index: number, user: User) {
    return user.id;
  }
}
