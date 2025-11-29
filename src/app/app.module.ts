import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { RegistrationFormComponent } from './registration-form/registration-form.component';
import { WordValidatorDirective } from './directives/word-validator';
import { UsernameAvailableDirective } from './directives/async-validator';
import { PhoneLibraryComponent } from './phone-library/phone-library.component';
import { UserListComponent } from './user-list/user-list.component';
import { UserEditComponent } from './user-list/user-edit/user-edit.component';
import { MyInputComponent } from './my-input/my-input.component';

@NgModule({
  declarations: [
    AppComponent,
    RegistrationFormComponent,
    WordValidatorDirective,
    UsernameAvailableDirective,
    PhoneLibraryComponent,
    UserListComponent,
    UserEditComponent,
    MyInputComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
