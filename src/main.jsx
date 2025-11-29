import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import Hero from './Components/Hero.jsx';
import Feature from './Components/Feature.jsx';
import Blog from './Components/Blog.jsx';


const router=createBrowserRouter([
  {
    path:'/',
    element:<App/>,
    children:[
      {
        path:"",
        element:<Hero />
      },
      {
        path:"feature",
        element:<Feature />
      },
      {
        path:"blog",
        element:<Blog />
      }
    ]
   }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
