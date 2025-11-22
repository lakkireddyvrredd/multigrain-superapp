import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-dashboard',
  template: `
    <h2>Dashboard</h2>
    <div>
      <p>Quick stats:</p>
      <ul>
        <li>Tasks: {{ tasksCount }}</li>
        <li>Expenses: {{ expensesCount }}</li>
        <li>Notes: {{ notesCount }}</li>
      </ul>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  tasksCount = 0;
  expensesCount = 0;
  notesCount = 0;
  constructor(private api: ApiService) {}
  ngOnInit(){
    this.api.get('/tasks').subscribe(t => this.tasksCount = (t as any[]).length, ()=>{});
    this.api.get('/expenses').subscribe(e => this.expensesCount = (e as any[]).length, ()=>{});
    this.api.get('/notes').subscribe(n => this.notesCount = (n as any[]).length, ()=>{});
  }
}
