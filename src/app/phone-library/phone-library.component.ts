import { Component } from '@angular/core';

@Component({
  selector: 'app-phone-library',
  templateUrl: './phone-library.component.html',
  styleUrls: ['./phone-library.component.scss']
})
export class PhoneLibraryComponent {
  // Array to hold phone input fields
  phoneInputs: string[] = [];
  
  // Array to hold saved phone numbers
  savedPhones: string[] = [];

  addPhone(): void {
    this.phoneInputs.push('');
  }

  removePhone(index: number): void {
    this.phoneInputs.splice(index, 1);
  }

  savePhones(): void {
    // Filter out empty values and save
    this.savedPhones = this.phoneInputs.filter(phone => phone.trim() !== '');
  }

  trackByIndex(index: number): number {
    return index;
  }
}
