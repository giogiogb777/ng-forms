import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, NgControl, ValidationErrors, Validator } from '@angular/forms';

@Directive({
    selector: '[appWordValidator]',
    providers: [
        {
            provide: NG_VALIDATORS,
            useExisting: WordValidatorDirective,
            multi: true
        }
    ]
})
export class WordValidatorDirective implements Validator {
    fn!: () => void;

    private _prohibitedWords = '';

    validate(control: AbstractControl): ValidationErrors | null {        
        if(control.value === this._prohibitedWords) {
            return { prohibitedWord: true };
        }

        return null;
    }

    registerOnValidatorChange?(fn: () => void): void {
        this.fn = fn;
        // throw new Error('Method not implemented.');
    }


}