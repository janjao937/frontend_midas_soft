import { createBrowserRouter, RouterProvider } from "react-router-dom";
import PageLayout from "./PageLayout";
import HomePage from "../pages/HomePage";
import DetailPage from "../pages/DetailPage";

const router = createBrowserRouter([
  {
    path: "",
    element: <PageLayout />,
    children: [{
        path: "/",
        element: <HomePage/>
        },
        {path: "/detail/:id", element: <DetailPage/>},
        {path: "*", element: <div>404 Not Found</div>},
    ],
  },
]);

const PageRoute =()=>{
    return(
       <RouterProvider router={router}/>
    );
}

export default PageRoute;