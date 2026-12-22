import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { MatError, MatFormField, MatInput, MatLabel } from '@angular/material/input';

@Component({
  selector: 'app-registration-form',
  imports: [MatLabel, MatFormField, FormField, MatInput, MatError],
  templateUrl: './registration-form.component.html',
})
export class RegistrationFormComponent {
  private readonly model = signal({ fullName: '' });

  protected form = form(this.model, (path) => {
    required(path.fullName);
  });
}
