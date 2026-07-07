# Task Manager - Project 3

## Overview

Task Manager is a simple full-stack web application that helps users manage their daily tasks. This project extends the previous version by adding persistent data storage using a JSON file. Tasks remain available even after restarting the server.

## Features

- Add New Tasks
- View All Tasks
- Update Existing Tasks
- Delete Tasks
- Persistent Data Storage using JSON File
- RESTful API
- Responsive User Interface

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- CORS
- File System (fs Module)

## Project Structure

```
Project 3/
│
├── node_modules/
├── package.json
├── package-lock.json
├── server.js
├── tasks.json
├── index.html
├── style.css
├── script.js
└── README.md
```

## Installation

### Clone the Repository

```bash
git clone https://github.com/yourusername/task-manager-project3.git
```

### Install Dependencies

```bash
npm install
```

### Start the Server

```bash
node server.js
```

The server will run at:

```
http://localhost:5000
```

## API Endpoints

### Get All Tasks

```
GET /tasks
```

### Add Task

```
POST /tasks
```

Example:

```json
{
  "name": "Complete Project 3"
}
```

### Update Task

```
PUT /tasks/:id
```

Example:

```json
{
  "name": "Updated Task"
}
```

### Delete Task

```
DELETE /tasks/:id
```

## Learning Outcomes

- Express.js Server Development
- REST API Development
- CRUD Operations
- JSON File Handling
- Backend Development
- API Integration
- Persistent Data Storage

## Future Enhancements

- MongoDB Database Integration
- User Authentication
- Task Categories
- Due Dates
- Priority Levels
- Search and Filter Tasks



## License

This project was developed for educational and internship purposes.
