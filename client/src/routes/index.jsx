import { createBrowserRouter, Outlet } from "react-router-dom";
import LandingPage from "../pages/landingPage";
import AdminDashboard from "../pages/adminPage";
import ServicePage from "../pages/landingPage/servicePage";
import AiAssistant from "../components/AiAssistant";
import MainLayout from "../layouts/mainLayout";

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        element: <LandingPage />,
        path: "/",
      },
      {
        element: <ServicePage />,
        path: "/services",
      },
    ],
  },
  {
    element: <AdminDashboard />,
    path: "/admin",
  },
]);

export default router;
