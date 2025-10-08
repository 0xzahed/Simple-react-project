import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import App from "./App";
import Root from "./Components/Root/Root";
import Home from "./Components/Home/Home";
import Mobile from "./Components/Mobile/Mobile";
import Laptops from "./Components/Laptops/Laptops";
import Users from "./Components/Users/Users";
import Users2 from "./Components/Users/Users2";
import UserDetails from "./Components/UserDetails/UserDetails";

const userPromise = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json()
);
const router = createBrowserRouter([
  {
    path: "/",
    // element: <div>Hello Router react</div>
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "mobile", Component: Mobile },
      { path: "laptop", Component: Laptops },

      {
        path: "users",
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        Component: Users,
      },

      {
        path: "users2",
        element: (
          <Suspense fallback={<span>Loading.....</span>}>
            <Users2 userPromise={userPromise}></Users2>
          </Suspense>
        ),
      },
      {
        path: "users/:userid",
        loader: ({ params }) =>
          // console.log("Params:", params);
          fetch(`https://jsonplaceholder.typicode.com/users/${params.userid}`),
        Component: UserDetails,
      },
    ],
  },
  {
    path: "about",
    element: <div>Welcome About Section</div>,
  },
  {
    path: "blogs",
    element: <div>All my blogs</div>,
  },
  {
    path: "app",
    Component: App,
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
