import {
  AsyncValidatorFn,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { UsersRepository } from '../data-access/users.store';
import { map, switchMap, timer, take } from 'rxjs';

export function uniqueNameValidator(repo: UsersRepository): AsyncValidatorFn {
  return (control: AbstractControl) => {
    return timer(600).pipe(
      switchMap(() => repo.users$.pipe(take(1))),
      map((users) => {
        const name: string = (control.value || '').trim().toLowerCase();
        const exists = users.some((u) => u.name.trim().toLowerCase() === name);
        return exists ? ({ nameNotUnique: true } as ValidationErrors) : null;
      })
    );
  };
}
