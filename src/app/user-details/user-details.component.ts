import { Component, Input } from '@angular/core';
import { User } from '../models/user/user';

@Component({
  selector: 'app-user-details',
  template: `
    <div class="card mt-3 p-3">
      <img [src]="user.image" class="rounded-circle" width="80">
      <h4>{{ user.firstName }} {{ user.lastName }}</h4>
      <p>@{{ user.username }}</p>
      <p>Email: {{ user.email }}</p>
    </div>
  `
})
export class UserDetailsComponent {
  @Input() user!: User;
}
