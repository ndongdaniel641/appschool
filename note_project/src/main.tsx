import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import './tailwind.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import React from 'react'
import Home from './component/Home.js'
import ConcertsCity from './component/ConcertsCity.js'
import About from './component/About.js'
import AuthLayout from './component/AuthLayout.js'
import Register from './component/Register.js'
import ConcertsHome from './component/ConcertsHome.js'
import ConcertsTrending from './component/ConcertsTrending.js'
import Login from './component/Login.js'

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      {
        path: "auth",
        Component: AuthLayout,
        children: [ 
          { path: "login", Component: Login },
          { path: "register", Component: Register },
        ],
      },
      {
        path: "concerts",
        children: [
          { index: true, Component: ConcertsHome },
          { path: ":city", Component: ConcertsCity },
          { path: "trending", Component: ConcertsTrending },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
