import { AbstractControl, AsyncValidatorFn, ValidatorFn } from '@angular/forms';

export class AsyncEmailValidators {
    static validateGmail: AsyncValidatorFn = (
        { value }: AbstractControl
    ) => {

        console.log(value, "__")
        // { key / value }

        const promise = new Promise(
            (res, rej) => {
                setTimeout(() => {

                    // if exists in db
                    if(value === 'test@gmail.com') {
                        res({ uniuque: true })
                    }

                    res(null);

                }, 2000)
            }
        );

        return promise as any;

        // if(value && typeof value === 'string' && value.endsWith('@gmail.com')) {
        //     return null;
        // }

        // return { notGmail: true }
    }
}