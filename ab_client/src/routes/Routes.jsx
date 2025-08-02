import {
  createBrowserRouter
} from "react-router-dom";
import Admin from "../dashboard/Admin";
import Moderator from "../dashboard/Moderator";
import Main from "../layout/Main";
import Home from "../pages/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main></Main>,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/admin",
        element: <Admin />,
      },
      {
        path: "/moderator",
        element: <Moderator />,
      },
    ],
  },
]);