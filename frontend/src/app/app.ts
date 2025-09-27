import { NgFor } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { CompileIdentifierMetadata } from '@angular/compiler';
import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

export interface TodoItem{
  id:number;
  task:string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule,NgFor, HttpClientModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  todoList : TodoItem [] = [];
  newTask:string = '';
  editText: string = "Create Task";
  holdId: number = 0;

  createTask():void{
    if(this.newTask.trim() !== ''){
      this.newTask = ''
    }
  }

  addTask():void{
    if(this.newTask.trim() !== ''){
      const newTodoItem : TodoItem = {
        id : Date.now(),
        task : this.newTask,
      }
      this.todoList.push(newTodoItem)
      this.newTask = ''
    }
  }

  editTask(id: number, task: string):void{
    this.editText = task
    this.holdId = id
  }

  saveEdit():void{
    if(this.editText.trim() !== ''){
      const todo = this.todoList.find(item => item.id === this.holdId);
      if (todo){
        todo.task = this.editText;
      }
    }
  }

  deleteTask(id: number):void{
    this.todoList = this.todoList.filter(item => item.id !== id)
  }

}
