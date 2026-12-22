# CLI Task Tracker

A simple command-line task management application built with JavaScript and Node.js.

The application allows users to manage their tasks directly from the terminal, with task data stored locally in a JSON file.

## Features

- Add new tasks.
- View all tasks.
- Update existing tasks.
- Delete tasks.
- Store tasks persistently using JSON file storage.

## Technologies Used

- JavaScript
- Node.js
- Node.js File System (`fs`) module
- Node.js Path (`path`) module
- JSON

## Getting Started

### Prerequisites

- Node.js installed on your computer.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Siya-Miya/TaskTracker.git
   ```

2. Navigate into the project directory:

   ```bash
   cd TaskTracker
   ```

3. Run the application:

   ```bash
   node index.js
   ```

## Data Storage

Tasks are stored locally in a `tasks.json` file. The application uses Node.js file system operations to read and write task data, allowing tasks to remain available between application runs.

## Purpose

This project was built to practise JavaScript fundamentals, command-line application development, file handling, JSON data storage and Git version control.

---

**Author:** Siyamthanda Miya