import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Components/Home";
import Home2 from "./Components/Home2";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/home2",
    element: <Home2 />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
