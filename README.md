# Employee Leave Management App

This is a **Ionic + React** application for managing employee leave requests with supervisor approvals. The app supports multiple employees and provides a supervisor view to approve or reject leave requests with optional notes. All data is stored locally in the browser using `localStorage`.

---

## Features

### Employee
- Sign in with employee name.
- Request leaves with the following details:
  - Start Date
  - End Date
  - Time Off Type (Vacation, Sick, Personal)
  - Reason
- View submitted leave requests.
- Sign out functionality.

### Supervisor
- View all leave requests from employees.
- Approve or reject leave requests.
- Add optional notes while approving/rejecting.
- Sign out functionality.

### General
- LocalStorage is used to persist leave requests across sessions.
- Simple tab-based navigation for leave request and leave details.
- Responsive design for mobile testing.

---

## Installation

### Prerequisites
- Node.js (>=14.x)
- Ionic CLI
- npm or yarn

### Steps
1. Clone the repository:

```bash
git clone <clone_url>
cd <repository-folder>
```
2. Install dependencies:

```bash
npm install
# or
yarn install
```
3. Run the app in the browser:

```bash
ionic serve --external
```
