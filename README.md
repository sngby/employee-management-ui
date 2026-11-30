# Employee Management UI

A React-based frontend application for managing employee records through a Spring Boot REST API.

## Features

- User login and logout using JWT authentication.
- View employee records.
- Role-based access for USER and ADMIN.
- ADMIN users can create, update, and delete employee records.
- View individual employee details.
- Form validation and error handling.
- Confirmation before deleting employee records.

## Technologies Used

**Application**
- React 19
- JavaScript
- Fetch API

**Development Tools**
- Vite
- ESLint

## Prerequisites

- Node.js and npm
- [Employee API](https://github.com/sngby/employee-api) backend running at `http://localhost:8080`

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/sngby/employee-management-ui.git
   ```

2. Navigate to the project directory:

   ```bash
   cd employee-management-ui
   ```

3. Install dependencies:

   ```bash
   npm ci
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the application in your browser at:

   `http://localhost:5173`

Make sure the Employee API backend is running before using the application.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server. |
| `npm run build` | Build the application for production. |
| `npm run lint` | Check the code for potential issues. |
| `npm run preview` | Preview the production build locally. |

## Project Purpose

This project was developed as part of my learning journey to practise React frontend development and integration with a Spring Boot REST API, including authentication, role-based access control, and employee management.