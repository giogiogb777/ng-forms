import { Component, Input, Output, EventEmitter } from '@angular/core';
import { User } from '../user-list.component';

@Component({
  selector: 'app-user-edit',
  templateUrl: './user-edit.component.html',
  styleUrls: ['./user-edit.component.scss']
})
export class UserEditComponent {
  @Input() user!: User;
  @Output() save = new EventEmitter<User>();
  @Output() cancel = new EventEmitter<void>();

  onSave(): void {
    this.save.emit(this.user);
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
