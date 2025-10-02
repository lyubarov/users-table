import { Injectable } from '@angular/core';
import { createStore } from '@ngneat/elf';
import {
  addEntities,
  selectAllEntities,
  setEntities,
  withEntities,
  updateEntities,
  getAllEntities,
  selectEntitiesCount,
} from '@ngneat/elf-entities';

export type User = {
  id: number;
  name: string;
  active: boolean;
};

@Injectable({ providedIn: 'root' })
export class UsersRepository {
  private store = createStore({ name: 'users' }, withEntities<User>());

  constructor() {
    const initialUsers: User[] = [
      { id: 1, name: 'Alice', active: true },
      { id: 2, name: 'Bob', active: true },
      { id: 3, name: 'Carol', active: false },
    ];
    this.store.update(setEntities(initialUsers));
  }

  users$ = this.store.pipe(selectAllEntities());
  usersCount$ = this.store.pipe(selectEntitiesCount());

  get snapshot(): User[] {
    return this.store.query(getAllEntities());
  }

  addUser(user: User) {
    this.store.update(addEntities(user));
  }

  toggleActive(id: number) {
    this.store.update(
      updateEntities(id, (entity) => ({ ...entity, active: !entity.active }))
    );
  }
}
