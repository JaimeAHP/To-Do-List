  import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../service/task';

@Component({
  selector: 'app-post-task',
  imports: [],
  templateUrl: './post-task.html',
  styleUrl: './post-task.css'
})
export class PostTask implements OnInit{

  tasks: any[] = [];

  constructor(private taskService: TaskService){}

  ngOnInit(){
    this.loadTasks();

  }

  loadTasks() {
    this.taskService.getTasks().subscribe(data => {
      this.tasks = data;
    });
  }

  // addTask(newTask: string) {
  //   const taskObj = {task: newTask};
  //   this.taskService.postTask(taskObj).subscribe(saved => {
  //     this.tasks.push(saved);
  //   });
  // }

}
