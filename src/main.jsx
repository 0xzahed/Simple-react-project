import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import App from './App';
import Root from './Components/Root/Root';
import Home from './Components/Home/Home';
import Mobile from './Components/Mobile/Mobile';


const router = createBrowserRouter([
  {
    path:'/',
    // element: <div>Hello Router react</div>
    Component: Root,
    children: [
      {index: true, Component: Home},
      {path: 'mobile', Component: Mobile}
    ]
  },
  {
    path: 'about',
    element: <div>Welcome About Section</div>
  },
  {
    path: 'blogs',
    element: <div>All my blogs</div>
  },
  {
    path: 'app',
    Component: App
  }
  
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
  <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
