// Day 7.3 exercise: recipe catalogue routes and parameterized detail pages.
import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import BasicRoutingExercise from "../../Day 7.2/Tasks/task1.jsx";
import UserListExercise from "../../Day 7.2/Tasks/task2.jsx";
import UserFilterExercise from "../../Day 7.2/Tasks/task3.jsx";
import HomePage from "./pages/HomePage.jsx";
import ListPage from "./pages/ListPage.jsx";
import DetailsPage from "./pages/DetailsPage.jsx";
import UsersPage from "./pages/UsersPage.jsx";
import UserDetailsPage from "./pages/UserDetailsPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="exercise" element={<BasicRoutingExercise />} />
        <Route path="users-exercise" element={<UserListExercise />} />
        <Route path="users-filters" element={<UserFilterExercise />} />
        <Route path="recipes" element={<ListPage />} />
        <Route path="recipes/:id" element={<DetailsPage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="users/:userId" element={<UserDetailsPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
