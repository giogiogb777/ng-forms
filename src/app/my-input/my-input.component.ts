import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-my-input',
  templateUrl: './my-input.component.html',
  styleUrls: ['./my-input.component.scss']
})
export class MyInputComponent {
  @Input() label: string = 'Label';
  @Input() placeholder: string = 'Enter text...';
  @Input() type: string = 'text';
  @Input() icon: string = '';
  
  value: string = '';
  isFocused: boolean = false;
}
