import { Component } from '@angular/core';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent {
  users: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Bob Wilson', email: 'bob@example.com' },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com' }
  ];

  searchTerm: string = '';
  editingUser: User | null = null;

  get filteredUsers(): User[] {
    if (!this.searchTerm.trim()) {
      return this.users;
    }
    const term = this.searchTerm.toLowerCase();
    return this.users.filter(user =>
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term)
    );
  }

  editUser(user: User): void {
    this.editingUser = { ...user };
  }

  deleteUser(id: number): void {
    this.users = this.users.filter(user => user.id !== id);
  }

  onSave(updatedUser: User): void {
    const index = this.users.findIndex(u => u.id === updatedUser.id);
    if (index !== -1) {
      this.users[index] = updatedUser;
    }
    this.editingUser = null;
  }

  onCancel(): void {
    this.editingUser = null;
  }
}
