import { createBrowserRouter } from 'react-router-dom';
import App from '../App.jsx';
import Home from '../components/home/Home.jsx';
import Login from '../components/authen/Login.jsx';
import Register from '../components/authen/Register.jsx';
export const router = createBrowserRouter([
  {
    path: "/super-car-k",
    element: (
      <>
        <App />
      </>
    ),
    children: [
      {
        path: "",
        element:
          <Home />
      },
      
    ]
  },
  {
    path: "/super-car-k/authen/login",
    element: <Login />
  },

  {
    path: "/super-car-k/authen/register",
    element: <Register />
  },
//   {
//     path: "*",
//     element:
//       <NotFound />
//   },

 
]);