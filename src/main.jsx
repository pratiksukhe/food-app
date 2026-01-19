import { createRoot } from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App';
import Body from './components/Body';
import Cart from './components/Cart';
import Contact from './components/Contact';
import Error from './components/Error';
import RestaurantMenu from './components/RestaurantMenu';

import { lazy, Suspense } from 'react';


// chunking, code splitting, dynamic bundling, dynamic loading, lazy loading, on demand loading

const Grocery= lazy(()=> import('./components/Grocery'));
const About = lazy(()=> import('./components/About'));

const appRouter = createBrowserRouter([
  {
    path: "/", 
    element: <App/>,
    children: [
      {
        path: "/",
        element: <Body/>
      },
      {
        path: "/about",
        element: <Suspense fallback={<>Loading...</>}><About/></Suspense>
      },
      {
        path: "/contact",
        element: <Contact/>
      },
      {
        path: "/grocery",
        element: <Suspense fallback={<>Loading...</>}><Grocery/></Suspense> 
      },
      {
        path: "/cart",
        element: <Cart/>
      },
      {
        path: "/restaurants/:resId",
        element: <RestaurantMenu/>
      }
    ],
    errorElement: <Error/>
  },
]);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={appRouter} />
)
