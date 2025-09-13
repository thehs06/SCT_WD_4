// TO-DO Web App JavaScript
class TodoApp {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentFilter = 'all';
        this.editingTaskId = null;
        
        this.initializeElements();
        this.bindEvents();
        this.renderTasks();
        this.updateTaskCount();
    }

    initializeElements() {
        // Form elements
        this.taskForm = document.getElementById('taskForm');
        this.taskInput = document.getElementById('taskInput');
        this.taskDate = document.getElementById('taskDate');
        this.taskTime = document.getElementById('taskTime');
        this.taskPriority = document.getElementById('taskPriority');
        
        // Task list elements
        this.taskList = document.getElementById('taskList');
        this.emptyState = document.getElementById('emptyState');
        this.taskCount = document.getElementById('taskCount');
        
        // Filter elements
        this.filterButtons = document.querySelectorAll('.filter-btn');
    }

    bindEvents() {
        // Form submission
        this.taskForm.addEventListener('submit', (e) => this.handleAddTask(e));
        
        // Filter buttons
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilter(e));
        });
        
        // Close edit mode with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.editingTaskId) {
                this.cancelEdit();
            }
        });
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    handleAddTask(e) {
        e.preventDefault();
        
        const taskText = this.taskInput.value.trim();
        if (!taskText) return;
        
        const task = {
            id: this.generateId(),
            text: taskText,
            completed: false,
            date: this.taskDate.value || null,
            time: this.taskTime.value || null,
            priority: this.taskPriority.value,
            createdAt: new Date().toISOString()
        };
        
        this.tasks.unshift(task);
        this.saveTasks();
        this.renderTasks();
        this.updateTaskCount();
        this.clearForm();
        
        // Add animation to new task
        setTimeout(() => {
            const newTaskElement = this.taskList.firstElementChild;
            if (newTaskElement) {
                newTaskElement.classList.add('fade-in');
            }
        }, 100);
    }

    handleEditTask(taskId) {
        const task = this.tasks.find(task => task.id === taskId);
        if (!task) return;
        
        const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
        if (!taskElement) return;
        
        const editInput = taskElement.querySelector('.edit-input');
        const editDate = taskElement.querySelector('.edit-date');
        const editTime = taskElement.querySelector('.edit-time');
        const editPriority = taskElement.querySelector('.edit-priority');
        
        const taskText = editInput.value.trim();
        if (!taskText) return;
        
        const taskIndex = this.tasks.findIndex(t => t.id === taskId);
        if (taskIndex !== -1) {
            this.tasks[taskIndex] = {
                ...this.tasks[taskIndex],
                text: taskText,
                date: editDate.value || null,
                time: editTime.value || null,
                priority: editPriority.value
            };
            
            this.saveTasks();
            this.renderTasks();
            this.editingTaskId = null;
        }
    }

    handleFilter(e) {
        const filter = e.target.dataset.filter;
        this.currentFilter = filter;
        
        // Update active filter button
        this.filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });
        e.target.classList.add('active');
        
        this.renderTasks();
    }

    toggleTaskComplete(taskId) {
        const task = this.tasks.find(task => task.id === taskId);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.renderTasks();
            this.updateTaskCount();
        }
    }

    deleteTask(taskId) {
        if (confirm('Are you sure you want to delete this task?')) {
            const taskIndex = this.tasks.findIndex(task => task.id === taskId);
            if (taskIndex !== -1) {
                const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
                if (taskElement) {
                    taskElement.classList.add('slide-out');
                    setTimeout(() => {
                        this.tasks.splice(taskIndex, 1);
                        this.saveTasks();
                        this.renderTasks();
                        this.updateTaskCount();
                    }, 300);
                }
            }
        }
    }

    editTask(taskId) {
        const task = this.tasks.find(task => task.id === taskId);
        if (task) {
            this.editingTaskId = taskId;
            this.renderTasks();
            
            // Focus the input after rendering
            setTimeout(() => {
                const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
                if (taskElement) {
                    const editInput = taskElement.querySelector('.edit-input');
                    if (editInput) {
                        editInput.focus();
                        editInput.select();
                    }
                }
            }, 100);
        }
    }

    cancelEdit() {
        this.editingTaskId = null;
        this.renderTasks();
    }

    clearForm() {
        this.taskForm.reset();
        this.taskPriority.value = 'medium'; // Reset to default
    }

    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'completed':
                return this.tasks.filter(task => task.completed);
            case 'pending':
                return this.tasks.filter(task => !task.completed);
            default:
                return this.tasks;
        }
    }

    renderTasks() {
        const filteredTasks = this.getFilteredTasks();
        
        if (filteredTasks.length === 0) {
            this.taskList.style.display = 'none';
            this.emptyState.style.display = 'block';
            return;
        }
        
        this.taskList.style.display = 'block';
        this.emptyState.style.display = 'none';
        
        this.taskList.innerHTML = filteredTasks.map(task => this.createTaskHTML(task)).join('');
        
        // Bind events to task elements
        this.bindTaskEvents();
    }

    createTaskHTML(task) {
        const dueDate = task.date ? new Date(task.date).toLocaleDateString() : null;
        const dueTime = task.time ? task.time : null;
        const isOverdue = this.isTaskOverdue(task);
        const isEditing = this.editingTaskId === task.id;
        
        return `
            <li class="task-item ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''} ${isEditing ? 'editing' : ''}" data-task-id="${task.id}">
                <div class="task-checkbox ${task.completed ? 'checked' : ''}" onclick="todoApp.toggleTaskComplete('${task.id}')">
                    ${task.completed ? '<i class="fas fa-check"></i>' : ''}
                </div>
                <div class="task-content">
                    <div class="task-main-content">
                        <div class="task-text">${this.escapeHtml(task.text)}</div>
                        <div class="task-meta">
                            ${dueDate ? `<span class="task-date"><i class="fas fa-calendar"></i> ${dueDate}</span>` : ''}
                            ${dueTime ? `<span class="task-time"><i class="fas fa-clock"></i> ${dueTime}</span>` : ''}
                            <span class="priority-badge priority-${task.priority}">${task.priority}</span>
                            ${isOverdue && !task.completed ? '<span class="overdue-badge">Overdue</span>' : ''}
                        </div>
                    </div>
                    <div class="task-edit-form">
                        <input type="text" class="edit-input" value="${this.escapeHtml(task.text)}" placeholder="Enter task text...">
                        <div class="edit-form-row">
                            <div class="form-group">
                                <label class="edit-label">Due Date:</label>
                                <input type="date" class="edit-date" value="${task.date || ''}">
                            </div>
                            <div class="form-group">
                                <label class="edit-label">Due Time:</label>
                                <input type="time" class="edit-time" value="${task.time || ''}">
                            </div>
                            <div class="form-group">
                                <label class="edit-label">Priority:</label>
                                <select class="edit-select edit-priority">
                                    <option value="low" ${task.priority === 'low' ? 'selected' : ''}>Low</option>
                                    <option value="medium" ${task.priority === 'medium' ? 'selected' : ''}>Medium</option>
                                    <option value="high" ${task.priority === 'high' ? 'selected' : ''}>High</option>
                                </select>
                            </div>
                        </div>
                        <div class="edit-form-actions">
                            <button type="button" class="btn btn-secondary" onclick="todoApp.cancelEdit()">Cancel</button>
                            <button type="button" class="btn btn-primary" onclick="todoApp.handleEditTask('${task.id}')">Save Changes</button>
                        </div>
                    </div>
                </div>
                <div class="task-actions">
                    <button class="action-btn edit-btn" onclick="todoApp.editTask('${task.id}')" title="Edit task">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete-btn" onclick="todoApp.deleteTask('${task.id}')" title="Delete task">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </li>
        `;
    }

    bindTaskEvents() {
        // Events are bound via onclick attributes in the HTML for simplicity
        // This method can be used for additional event binding if needed
    }

    isTaskOverdue(task) {
        if (!task.date || task.completed) return false;
        
        const today = new Date();
        const taskDate = new Date(task.date);
        today.setHours(0, 0, 0, 0);
        taskDate.setHours(0, 0, 0, 0);
        
        return taskDate < today;
    }

    updateTaskCount() {
        const totalTasks = this.tasks.length;
        const completedTasks = this.tasks.filter(task => task.completed).length;
        const pendingTasks = totalTasks - completedTasks;
        
        let countText = '';
        switch (this.currentFilter) {
            case 'completed':
                countText = `${completedTasks} completed task${completedTasks !== 1 ? 's' : ''}`;
                break;
            case 'pending':
                countText = `${pendingTasks} pending task${pendingTasks !== 1 ? 's' : ''}`;
                break;
            default:
                countText = `${totalTasks} task${totalTasks !== 1 ? 's' : ''} (${pendingTasks} pending, ${completedTasks} completed)`;
        }
        
        this.taskCount.textContent = countText;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    saveTasks() {
        try {
            localStorage.setItem('todoTasks', JSON.stringify(this.tasks));
        } catch (error) {
            console.error('Error saving tasks:', error);
        }
    }

    loadTasks() {
        try {
            const savedTasks = localStorage.getItem('todoTasks');
            return savedTasks ? JSON.parse(savedTasks) : [];
        } catch (error) {
            console.error('Error loading tasks:', error);
            return [];
        }
    }

    // Utility methods for external access
    clearAllTasks() {
        if (confirm('Are you sure you want to delete all tasks? This action cannot be undone.')) {
            this.tasks = [];
            this.saveTasks();
            this.renderTasks();
            this.updateTaskCount();
        }
    }

    exportTasks() {
        const dataStr = JSON.stringify(this.tasks, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'todo-tasks.json';
        link.click();
        URL.revokeObjectURL(url);
    }

    importTasks(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedTasks = JSON.parse(e.target.result);
                if (Array.isArray(importedTasks)) {
                    this.tasks = importedTasks;
                    this.saveTasks();
                    this.renderTasks();
                    this.updateTaskCount();
                    alert('Tasks imported successfully!');
                } else {
                    alert('Invalid file format. Please select a valid JSON file.');
                }
            } catch (error) {
                alert('Error importing tasks. Please check the file format.');
            }
        };
        reader.readAsText(file);
    }
}

// Additional CSS for overdue tasks
const overdueStyles = `
    .task-item.overdue {
        border-color: #e74c3c;
        background: linear-gradient(135deg, rgba(231, 76, 60, 0.2) 0%, rgba(192, 57, 43, 0.2) 100%);
        box-shadow: 0 8px 24px rgba(231, 76, 60, 0.3);
    }
    
    .overdue-badge {
        background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
        color: white;
        padding: 4px 8px;
        border-radius: 12px;
        font-size: 0.7rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        box-shadow: 0 2px 8px rgba(231, 76, 60, 0.4);
        border: 1px solid rgba(255, 255, 255, 0.2);
    }
    
    .task-item.overdue .task-text {
        color: #e74c3c;
        font-weight: 700;
    }
    
    .task-item.overdue::before {
        background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
        transform: scaleY(1);
    }
`;

// Add overdue styles to the page
const styleSheet = document.createElement('style');
styleSheet.textContent = overdueStyles;
document.head.appendChild(styleSheet);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.todoApp = new TodoApp();
    
    // Add some sample tasks if no tasks exist
    if (window.todoApp.tasks.length === 0) {
        const sampleTasks = [
            {
                id: window.todoApp.generateId(),
                text: 'Welcome to your TO-DO app! Click the checkbox to mark as complete.',
                completed: false,
                date: null,
                time: null,
                priority: 'medium',
                createdAt: new Date().toISOString()
            },
            {
                id: window.todoApp.generateId(),
                text: 'Try adding a new task with a due date and priority.',
                completed: false,
                date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
                time: '09:00',
                priority: 'high',
                createdAt: new Date().toISOString()
            },
            {
                id: window.todoApp.generateId(),
                text: 'Edit this task by clicking the edit button.',
                completed: false,
                date: null,
                time: null,
                priority: 'low',
                createdAt: new Date().toISOString()
            }
        ];
        
        window.todoApp.tasks = sampleTasks;
        window.todoApp.saveTasks();
        window.todoApp.renderTasks();
        window.todoApp.updateTaskCount();
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to add task
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (document.activeElement === window.todoApp.taskInput) {
            window.todoApp.taskForm.dispatchEvent(new Event('submit'));
        }
    }
    
    // Ctrl/Cmd + / to focus task input
    if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault();
        window.todoApp.taskInput.focus();
    }
});

// Add service worker for offline functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker registration can be added here for offline functionality
    });
}
