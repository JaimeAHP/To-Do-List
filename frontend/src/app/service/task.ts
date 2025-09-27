import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const BASIC_URL = 'http://localhost:8080'

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  constructor(private http: HttpClient) {}

  postTask(task: any): Observable<any> {
    return this.http.post(BASIC_URL + '/api/task', task);
  }

  getTasks(): Observable<any> {
    return this.http.get(BASIC_URL + '/api/task');
  }

  deleteTask(id: number): Observable<any> {
    return this.http.delete(BASIC_URL + `/api/task/${id}`);
  }

  updateTask(id: number, task: any): Observable<any> {
    return this.http.put(BASIC_URL + `/api/task/${id}`, task);
  }
}
