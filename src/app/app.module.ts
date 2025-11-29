import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { RegistrationFormComponent } from './registration-form/registration-form.component';
import { PhoneLibraryComponent } from './phone-library/phone-library.component';
import { UserListComponent } from './user-list/user-list.component';
import { UserEditComponent } from './user-list/user-edit/user-edit.component';
import { MyInputComponent } from './my-input/my-input.component';
import { ValidateGmail } from './my-directive';

@NgModule({
  declarations: [
    AppComponent,
    RegistrationFormComponent,
    PhoneLibraryComponent,
    UserListComponent,
    UserEditComponent,
    MyInputComponent,
    ValidateGmail
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
