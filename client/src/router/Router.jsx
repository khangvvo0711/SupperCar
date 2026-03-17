import { createBrowserRouter } from 'react-router-dom';
import App from '../App.jsx';
import Home from "../pages/Home.jsx";
import Login from '../components/authen/Login.jsx';
import Register from '../components/authen/Register.jsx';
import About from '../pages/About.jsx';
import Contact from '../pages/Contact.jsx';
import { Store } from '../pages/Store.jsx';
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
      {
        path: "about",
        element:
          <About />
      },
      {
        path: "contact",
        element:
          <Contact />
      },
      {
        path: "store",
        element:
          <Store />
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