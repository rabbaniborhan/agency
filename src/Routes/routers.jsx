import { createBrowserRouter } from "react-router-dom";
import Main from "../Layout/Main";
import Contact from "../Pages/Contact/Contact";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import About from "../Pages/Home/About/About";
import Home from "../Pages/Home/Home/Home";
import Portfolio from "../Pages/Portfolio/Portfolio";
import PortfolioDetails from "../Pages/PortfolioDetails/PortfolioDetails";
import SingleService from "../Pages/SingleService/SingleService";

export const router = createBrowserRouter([
  {
    path: "",
    element: <Main />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/contact",
        element: <Contact isContact={true} />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/service-details/:id",
        loader: () =>
          import("../../public/serviceData.json").then(
            (module) => module.default
          ),
        element: <SingleService />,
      },
      {
        path: "/portfolio",
        element: <Portfolio />,
      },
      {
        path: "/portfolio-details/:id",
        element: <PortfolioDetails />,
      },
    ],
  },
]);
