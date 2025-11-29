import { Directive, Input } from '@angular/core';
import { AbstractControl, AsyncValidator, NG_ASYNC_VALIDATORS, ValidationErrors } from '@angular/forms';

@Directive({
    selector: '[usernameAvailable]',
    providers: [
        {
            provide: NG_ASYNC_VALIDATORS,
            useExisting: UsernameAvailableDirective,
            multi: true
        }
    ]
})
export class UsernameAvailableDirective implements AsyncValidator {
    validate(control: AbstractControl): Promise<ValidationErrors | null> {        
        return new Promise((resolve) => {
            setTimeout(() => {
                if (control.value === 'admin') {
                    resolve({ usernameTaken: true });
                } else {
                    resolve(null);
                }
            }, 2000);
        });
    }
}