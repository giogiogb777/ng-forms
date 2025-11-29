import { Component, forwardRef, Input } from '@angular/core';
import { AbstractControl, ControlValueAccessor, NG_VALIDATORS, NG_VALUE_ACCESSOR, ValidationErrors, Validator } from '@angular/forms';

type MyFn = (value: string) => void

@Component({
  selector: 'app-my-input',
  templateUrl: './my-input.component.html',
  styleUrls: ['./my-input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MyInputComponent),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => MyInputComponent),
      multi: true
    }
  ]
})
export class MyInputComponent implements ControlValueAccessor, Validator {
  @Input() label: string = 'Label';
  @Input() placeholder: string = 'Enter text...';
  @Input() type: string = 'text';
  @Input() icon: string = '';
  
  value: string = '';
  onChange: MyFn;
  onTouched: MyFn;
  isDisabled: boolean;

  isFocused: boolean = false;

  public validate({ value }: AbstractControl): ValidationErrors | null {
    if(value === 'test') {
      return { customValueValidator: true }
    }
    return null;
    // throw new Error('Method not implemented.');
  }
  // registerOnValidatorChange?(fn: () => void): void {
  //   throw new Error('Method not implemented.');
  // }

  public writeValue(value: string): void {
    console.log('__WRITE_VALUE_CALLED__')

    this.value = value;
  }

  public registerOnChange(fn: MyFn): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: MyFn): void {
    this.onTouched = fn;
  }

  public setDisabledState?(isDisabled: boolean): void {
    console.log('__DISABLE_CALLED__')
    this.isDisabled = isDisabled
  }
}
