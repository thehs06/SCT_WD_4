# TO-DO WEB APP

A modern, responsive web application for managing your daily tasks with a beautiful user interface and comprehensive functionality.

## Features

### Core Functionality
- ✅ **Add Tasks**: Create new tasks with descriptions
- ✅ **Edit Tasks**: Modify existing task details
- ✅ **Mark Complete**: Toggle task completion status
- ✅ **Delete Tasks**: Remove tasks with confirmation
- ✅ **Date & Time**: Set due dates and times for tasks
- ✅ **Priority Levels**: Assign low, medium, or high priority to tasks

### Advanced Features
- 🔍 **Filter Tasks**: View all, pending, or completed tasks
- 💾 **Local Storage**: Tasks persist between browser sessions
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- ⚡ **Smooth Animations**: Beautiful transitions and hover effects
- 🎨 **Modern UI**: Gradient backgrounds, glassmorphism effects, and clean typography
- ⌨️ **Keyboard Shortcuts**: 
  - `Ctrl/Cmd + Enter`: Add task
  - `Ctrl/Cmd + /`: Focus task input
  - `Escape`: Close edit modal

### Visual Indicators
- **Priority Badges**: Color-coded priority levels
- **Overdue Tasks**: Special styling for overdue tasks
- **Task Statistics**: Real-time count of tasks by status
- **Empty State**: Helpful message when no tasks exist

## Getting Started

1. **Clone or Download**: Get the project files
2. **Open**: Simply open `index.html` in your web browser
3. **Start Using**: Begin adding and managing your tasks immediately!

## File Structure

```
Task 4/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup and modern features
- **CSS3**: Flexbox, Grid, animations, and responsive design
- **Vanilla JavaScript**: ES6+ features, classes, and modern APIs
- **Font Awesome**: Icons for better user experience
- **Local Storage API**: Data persistence

### Key Features Implementation
- **Object-Oriented Design**: Clean, maintainable code structure
- **Event-Driven Architecture**: Responsive user interactions
- **Data Validation**: Input sanitization and error handling
- **Accessibility**: Keyboard navigation and screen reader support
- **Performance**: Efficient DOM manipulation and minimal reflows

## Usage Examples

### Adding a Task
1. Type your task description in the input field
2. Optionally set a due date and time
3. Choose a priority level
4. Click "Add Task" or press `Ctrl/Cmd + Enter`

### Managing Tasks
- **Complete**: Click the circular checkbox
- **Edit**: Click the yellow edit button
- **Delete**: Click the red delete button
- **Filter**: Use the filter buttons to view specific task types

### Keyboard Shortcuts
- `Ctrl/Cmd + Enter`: Submit the current form
- `Ctrl/Cmd + /`: Focus the task input field
- `Escape`: Close any open modal

## Customization

The app is designed to be easily customizable:

### Colors
Modify the CSS custom properties in `styles.css` to change the color scheme:
```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --success-color: #28a745;
  --danger-color: #dc3545;
}
```

### Features
Add new functionality by extending the `TodoApp` class in `script.js`.

## Sample Data

The app includes sample tasks to help you get started. These can be deleted once you add your own tasks.

## Future Enhancements

Potential features for future versions:
- 📁 Task categories/projects
- 🔄 Task synchronization across devices
- 📊 Progress tracking and analytics
- 🏷️ Task tags and labels
- 📤 Export/import functionality
- 🌙 Dark mode toggle
- 🔔 Task reminders and notifications

## Support

This is a standalone web application that runs entirely in your browser. No server setup or external dependencies required!

---

**Built with ❤️ for efficient task management**
