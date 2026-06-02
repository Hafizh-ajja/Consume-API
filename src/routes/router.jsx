import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../pages/Home";
import Profile from "../pages/Profile";
import Contact from "../pages/Contact";
import NotFound from "../pages/not-found";
import Delete from "../pages/Delate";

export default function Routes() {

    const router = createBrowserRouter([
        {
            path: "*",
            element: <NotFound />
        },
        {
            path: "/",
            element: <Home />
        },
        {
            path: "/Profile",
            element: <Profile />
        },
        {
            path: "/Contact",
            element: <Contact />
        },
        {
            path: "/Delete",
            element: <Delete />
        }
    ]);

    return <RouterProvider router={router} />;
}