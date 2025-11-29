import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { EmailValidators } from './common/validators/email.validators';
import { AsyncEmailValidators } from './common/validators/async-email.validator';

interface IAddressForm {
  country: FormControl<string>,
  zipCode: FormControl<string>
}

interface IMyForm {
  searchCriteria: FormControl<string>;
  transferType?: FormControl<string | null>;
  address: FormGroup<IAddressForm>,
  hobbies: FormArray<FormControl<string>>;
  newProperty: FormControl<string | null>;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  public form: FormGroup<IMyForm>;
  private transferType = 'someone';

  constructor(
    private readonly fb: FormBuilder
  ) { }

  public ngOnInit(): void {
    this.initForm();

    // this.form.get('searchCriteria')?.valueChanges
    //   .subscribe(
    //     (value) => {
    //       console.log(value, '__VALUE__')
    //     }
    //   )

    setTimeout(() => {
      // this.form.get('searchCriteria')?.setValue('__TEST__', {
      //   emitEvent: false
      // })
          //  this.form.get('newProperty')?.disable()
    // this.form.patchValue({
    //   searchCriteria: '__TEST__2',
    // })
    }, 2000)
 
  }

  private initForm(): void {

    this.form = this.fb.group<IMyForm>({
      searchCriteria: this.fb.nonNullable.control(''),
      address: this.fb.group<IAddressForm>({
        country: this.fb.nonNullable.control<string>(''),
        zipCode: this.fb.nonNullable.control<string>('')
      }),
      hobbies: this.fb.array<FormControl<string>>([]),
      newProperty: this.fb.nonNullable.control<string>('__INITIAL_VALUE__')
    })

    if(this.transferType === 'someone') {
      this.form.addControl('transferType', this.fb.nonNullable.control<string>('_BLALBA__'))
    }
  }

  // AbstractControl
  // FormControl FormGroup FormArray
  // FormControl
  // FormGroup
  // FormArray

  //CVA

  // public ngOnInit(): void {
  //   console.log(
  //     this.myControl, "__MY_CONTROL"
  //   )
  // }

  public onAddHobby(): void {
    (this.form.get('hobbies') as FormArray).push(
      this.fb.nonNullable.control<string>('__HOBBY__')
    )
  }

  public myFn(): void {
    // console.log(this.myControl)
  }
  title = 'my-app';

  public onSubmit(): void {
    console.log('__HERE__');

    console.log(this.form);
    console.log(this.form.value);

    console.log(this.form.getRawValue());
  }

  public disableUsername(): void {
    this.form.get('searchCriteria')?.disable();
  }
}
