import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Layout from "./features/Layout/components/Layout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getFromLocalestorage } from "./services/localstorage";
import SelectTutor from "./features/select-tutor/pages/SelectTutor";
import MonthlyClass from "./features/select-tutor/pages/SelectedClass";
import WeeklyClass from "./features/select-tutor/pages/WeeklyClass";
import TutorProfile from "./features/select-tutor/pages/TutorProfile";
import CartSummary from "./features/select-tutor/pages/CartSummary";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/tutor/register",
        element: <Register />,
      },
      {
        path: "/student/register",
        element: <Register />,
      },
      {
        path: "/saler/register",
        element: <Register />,
      },
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/view-cart",
        element: <CartSummary />,
      },
      {
        path: "/select-tutor-public-profile/:id",
        element: <TutorProfile />,
      },
      {
        path: "/select-tutor/:total_class",
        element: <SelectTutor />,
      },
    ],
  },
]);
function App() {
  const { i18n } = useTranslation();
  const langFromLocalstorage = getFromLocalestorage("lang");
  useEffect(() => {
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
  }, [i18n.language]);
  useEffect(() => {
    i18n.changeLanguage(langFromLocalstorage);
  }, []);
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
