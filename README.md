# Event Management App

## Project Overview

This Event Management App is a React application developed as part of an Advanced React course project.

The application allows users to browse, search, filter, create, edit and delete events. It communicates with a REST API using JSON Server and manages shared application state through the React Context API.

The main goal of this project is to apply advanced React concepts and create a functional, responsive and user-friendly application.

## Live Demo

Frontend: https://project-eventmanager-final.vercel.app/

Backend: Hosted on Render using JSON Server.

The application supports both local development and online deployment. Environment variables are used to configure the API URL for each environment.

Note: This is a demonstration project. Data changes are not guaranteed to persist because the backend uses temporary storage.

## Features

- Display a list of events with images, descriptions, dates and categories.
- View detailed information about individual events.
- Search events by title.
- Filter events by multiple categories.
- Create new events using a modal form.
- Edit existing events.
- Delete events with a confirmation dialog.
- Validate required form fields, categories and event dates.
- Display success and error notifications.
- Display skeleton components while loading data.
- Responsive layout for desktop and mobile devices.
- Accessibility features, including keyboard navigation, focus indicators and form labels.
- User-friendly date and time formatting.
- Error boundary for unexpected application errors.

## Technologies Used

| Technology        | Purpose                             |
| ----------------- | ----------------------------------- |
| React 19          | Frontend development                |
| JavaScript        | Application logic                   |
| Vite              | Development and build tool          |
| Chakra UI 3       | UI components and responsive design |
| React Router 7    | Client-side navigation              |
| React Context API | Global state management             |
| React Hooks       | State management and reusable logic |
| JSON Server       | Mock REST API                       |
| Fetch API         | Communication with the backend      |
| ESLint            | Code quality                        |

## Installation and Setup

### Prerequisites

Make sure Node.js and npm are installed on your computer.

### 1. Install dependencies

Open the project folder in your terminal and run:

```bash
npm install
```

### 2. Start the backend server

Run JSON Server using the provided `events.json` file:

```bash
npx json-server events.json --port 3000
```

The backend will be available at:

http://localhost:3000

### 3. Start the React application

Open a second terminal and run:

```bash
npm run dev
```

Open the URL displayed in the terminal, usually:

http://localhost:5173

Both the frontend and backend servers must be running to use the application.

## Application Pages

### Events Page

Displays all available events. Users can search for events by title, filter them by category and select an event to view its details.

### Event Detail Page

Displays detailed information about a selected event, including its title, description, image, location, start time, end time and categories.

Users can edit or delete the selected event.

### About Page

Provides additional information about the application.

## Project Structure

```text
src/
├── components/
│   ├── AddEventModal.jsx
│   ├── EditEventModal.jsx
│   ├── ErrorPage.jsx
│   ├── Navigation.jsx
│   ├── Root.jsx
│   └── ui/
├── context/
│   └── EventContext.jsx
├── hooks/
│   └── useEvents.js
├── pages/
│   ├── About.jsx
│   ├── EventPage.jsx
│   └── EventsPage.jsx
├── services/
│   └── api.js
├── utils/
│   ├── formatDateTime.js
└── main.jsx
```

- **components:** Reusable UI components and modal forms.
- **context:** Global state management for events and categories.
- **hooks:** Custom React hooks.
- **pages:** Individual application pages.
- **services:** API requests and backend communication.

## API Endpoints

The application communicates with the JSON Server REST API using the following endpoints:

| Method | Endpoint    | Description              |
| ------ | ----------- | ------------------------ |
| GET    | /events     | Retrieve all events      |
| GET    | /categories | Retrieve all categories  |
| POST   | /events     | Create a new event       |
| PATCH  | /events/:id | Update an existing event |
| DELETE | /events/:id | Delete an event          |

Event data is stored in the `events.json` file.

## State Management

The application uses the React Context API to manage shared state across different components.

The `EventContext` provides access to events, categories, loading states and error states.

The custom `useEvents()` hook simplifies access to the context and makes the code more reusable and maintainable.

## Accessibility

The application includes accessibility improvements such as:

- Keyboard-accessible navigation and event cards.
- Visible keyboard focus indicators.
- Form labels and required fields.
- Accessible dialog components.
- Semantic HTML elements.
- ARIA attributes.
- Screen reader loading notifications.

## Available Scripts

| Command           | Description                  |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start the development server |
| `npm run build`   | Create a production build    |
| `npm run lint`    | Run ESLint                   |
| `npm run preview` | Preview the production build |

## Learning Outcomes

During this project, I practiced and applied the following React concepts:

- Component composition and reusable components.
- React Context and global state management.
- React Hooks and custom hooks.
- Client-side routing with React Router.
- REST API communication.
- CRUD operations.
- Controlled forms and form validation.
- Modal dialogs and skeleton loading states.
- Error handling and user feedback.
- Responsive design and accessibility.
- Debugging and code organization.

## AI Assistance

ChatGPT was used as a supporting tool for code reviews,
debugging, accessibility improvements and project
documentation.
