import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  public formGroup = new FormGroup({});
  public formControl = new FormControl<string>('');
  public formArray = new FormArray([]);

  title = 'my-app';
}
