import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsersRepository, User } from '../../data-access/users.store';
import { uniqueNameValidator } from '../../util/unique-name.validator';
import { DialogRef } from '@angular/cdk/dialog';

@Component({
  selector: 'app-add-user-modal',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-user-modal.component.html',
  styleUrl: './add-user-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddUserModalComponent {
  private fb = inject(FormBuilder);
  private repo = inject(UsersRepository);
  private dialogRef = inject(DialogRef<AddUserModalComponent>);

  form = this.fb.group({
    name: this.fb.control('', {
      validators: [Validators.required],
      asyncValidators: [uniqueNameValidator(this.repo)],
      updateOn: 'blur',
    }),
    active: this.fb.control(false),
  });

  public create() {
    if (this.form.invalid || this.form.pending) return;
    const users = this.repo.snapshot;
    const nextId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
    const user: User = {
      id: nextId,
      name: this.form.value.name!.trim(),
      active: this.form.value.active ?? false,
    };
    this.repo.addUser(user);
    this.dialogRef.close();
  }

  public cancel() {
    this.dialogRef.close();
  }
}
