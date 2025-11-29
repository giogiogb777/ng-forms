import { AbstractControl, ValidatorFn } from '@angular/forms';

export class EmailValidators {
    static validateGmail: ValidatorFn = (
        { value }: AbstractControl
    ) => {
        // { key / value }

        if(value && typeof value === 'string' && value.endsWith('@gmail.com')) {
            return null;
        }

        return { notGmail: true }
    }
}