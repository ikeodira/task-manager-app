import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
    selector: 'app-task-form',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './task-form.component.html',
    styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {
    newTask: Partial<Task> = {
        title: '',
        description: '',
        priority: 'medium'
    };

    constructor(
        private taskService: TaskService,
        private router: Router
    ) { }

    addTask(): void {
        if (this.newTask.title) {
            const taskToAdd: Task = {
                id: 0, // Service handles ID
                title: this.newTask.title,
                description: this.newTask.description || '',
                priority: this.newTask.priority as 'low' | 'medium' | 'high',
                dueDate: new Date().toISOString(), // Default to now for simplicity
                createdAt: new Date().toISOString(),
                completed: false
            };
            this.taskService.addTask(taskToAdd).subscribe(() => {
                this.router.navigate(['/tasks']);
            });
        }
    }
}
