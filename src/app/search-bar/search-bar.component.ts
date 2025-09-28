import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  template: `
    <div class="input-group mb-3">
      <input #username type="text" class="form-control" placeholder="Buscar usuario...">
      <button class="btn btn-primary" (click)="onSearch.emit(username.value)">Buscar</button>
    </div>
  `
})
export class SearchBarComponent {
  @Output() onSearch = new EventEmitter<string>();
}