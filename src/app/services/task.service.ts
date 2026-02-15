import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({
    providedIn: 'root'
})
export class TaskService {
    private apiUrl = 'http://localhost:3000/tasks';

    constructor(private http: HttpClient) { }

    getTasks(): Observable<Task[]> {
        return this.http.get<Task[]>(this.apiUrl);
    }

    getTask(id: number): Observable<Task | undefined> {
        return this.http.get<Task>(`${this.apiUrl}/${id}`);
    }

    addTask(task: Task): Observable<Task> {
        return this.http.post<Task>(this.apiUrl, task);
    }

    deleteTask(task: Task): Observable<Task> {
        const url = `${this.apiUrl}/${task.id}`;
        return this.http.delete<Task>(url);
    }

    updateTask(task: Task): Observable<Task> {
        const url = `${this.apiUrl}/${task.id}`;
        return this.http.put<Task>(url, task);
    }

    updateTaskReminder(task: Task): Observable<Task> {
        return this.updateTask(task);
    }
}
