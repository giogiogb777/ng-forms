import { Directive, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
    selector: '[validateGmail]',
    providers: [
        {
            provide: NG_VALIDATORS,
            useExisting: forwardRef(() => ValidateGmail),
            multi: true
        }
    ]
})
export class ValidateGmail implements Validator {
    public validate({ value }: AbstractControl): ValidationErrors | null {
        if(value && value.endsWith('@gmail.com')) {
            return null;
        }

        return { wrongEmail: true }
    }
}