import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  template: `<h1>Multigrain Super App</h1>
  <div>
    <app-dashboard></app-dashboard>
    <hr>
    <app-tasks></app-tasks>
  </div>`
})
export class AppComponent {}
