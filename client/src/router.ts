import { createBrowserRouter } from 'react-router'
import App from './App.tsx'

// Client-side route definitions. Page routes are added here as they are built.
export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
  },
])
