# TypeScript Task Manager

A simple command-line task manager built with TypeScript and Node.js. It allows users to add, view, complete, and delete tasks. Tasks are saved in a JSON file so they remain available after restarting the application.

## Features

- Add new tasks
- List all tasks
- Mark tasks as completed
- Delete tasks
- Save tasks in a JSON file
- Handle missing task files

## Requirements

- Node.js
- npm

## Installation

Clone the repository:

```bash
git clone https://github.com/kennethekpere/ts-task-manager.git
```

Move into the project folder:

```bash
cd ts-task-manager
```

Install dependencies:

```bash
npm install
```

## Usage

Add a task:

```bash
npm start -- add "Learn Node.js"
```

List all tasks:

```bash
npm start -- list
```

Mark a task as completed:

```bash
npm start -- done 1
```

Delete a task:

```bash
npm start -- delete 1
```

## Technologies Used

- TypeScript
- Node.js
- JSON file storage
- Node.js File System Promises API

## Author

Kenny