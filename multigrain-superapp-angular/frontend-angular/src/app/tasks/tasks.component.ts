import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-tasks',
  template: `
    <h2>Tasks</h2>
    <form (submit)='create()'>
      <input [(ngModel)]='title' name='title' placeholder='New task' required>
      <button type='submit'>Add</button>
    </form>
    <ul>
      <li *ngFor='let t of tasks'>
        <input type='checkbox' [(ngModel)]='t.done' (change)='toggle(t)'> {{ t.title }}
        <button (click)='remove(t)'>x</button>
      </li>
    </ul>
  `
})
export class TasksComponent implements OnInit {
  tasks: any[] = [];
  title = '';
  constructor(private api: ApiService) {}
  ngOnInit(){ this.load(); }
  load(){ this.api.get('/tasks').subscribe((r:any)=> this.tasks = r, ()=>{}); }
  create(){
    if(!this.title) return;
    this.api.post('/tasks', { title: this.title }).subscribe(()=> { this.title=''; this.load(); }, ()=>{});
  }
  toggle(t:any){
    this.api.put('/tasks/'+t._id, { done: t.done }).subscribe(()=>{}, ()=>{});
  }
  remove(t:any){
    this.api.delete('/tasks/'+t._id).subscribe(()=> this.load(), ()=>{});
  }
}
