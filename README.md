# ethara.ai - Employee Management System

A modern, responsive employee management system built with React, Vite, and Tailwind CSS.

## Features

- 📊 **Dashboard** - Overview of employees, attendance statistics, and analytics
- 👥 **Employee Management** - Add, edit, delete, and search employees
- 📅 **Attendance Management** - Mark and track employee attendance
- 🎨 **Modern UI** - Glassmorphism design with dark/light theme support
- 📱 **Responsive** - Works seamlessly on desktop, tablet, and mobile devices

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Styling
- **React Router** - Navigation
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (optional, uses default if not provided):
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and configure your settings:
   ```
   # API Base URL (default: https://backend-ethara.onrender.com)
   VITE_API_BASE_URL=https://backend-ethara.onrender.com
   
   # Use mock data instead of real API (for development)
   # Set to 'true' to always use mock data, or leave unset for automatic fallback
   VITE_USE_MOCK_DATA=false
   ```
   
   **Note:** If the backend is unavailable, the app will automatically fall back to mock data. You can also force mock data mode by setting `VITE_USE_MOCK_DATA=true`.

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/      # Reusable components (Layout, Sidebar)
├── context/         # React contexts (Theme, Auth)
├── pages/           # Page components (Dashboard, EmployeeManagement, AttendanceManagement)
├── services/        # API service layer
├── utils/           # Utility functions
└── index.css        # Global styles and theme variables
```

## API Integration

The application expects a backend API running on `https://backend-ethara.onrender.com` (or the URL specified in `.env`).

### Automatic Fallback to Mock Data

If the backend server is unavailable or times out (after 5 seconds), the application will automatically fall back to mock data. This allows you to:
- Develop the frontend without a running backend
- Test the UI with sample data
- Continue working even when the API is down

You'll see a console warning: `"Backend unavailable, falling back to mock data"` when this happens.

### Required API Endpoints

If you're using a real backend, it should provide these endpoints:

- `GET /api/employees` - Get all employees (returns `{ data: [...] }`)
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee
- `GET /api/attendance` - Get attendance records (returns `{ data: [...] }`)
- `POST /api/attendance` - Mark attendance
- `GET /api/dashboard/stats` - Get dashboard statistics (returns `{ data: {...} }`)

**Response Format:** The backend should return data wrapped in a `data` property, e.g., `{ data: [...] }` or `{ data: {...} }`.

## License

© 2026 ethara.ai
