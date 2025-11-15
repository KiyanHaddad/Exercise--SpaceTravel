import { Link, NavLink, Navigate, Route, Routes } from "react-router-dom";
import styles from "./App.module.css";

import HomePage from "./pages/HomePage.jsx";
import SpacecraftsPage from "./pages/SpacecraftsPage.jsx";
import SpacecraftDetailPage from "./pages/SpacecraftDetailPage.jsx";
import SpacecraftConstructionPage from "./pages/SpacecraftConstructionPage.jsx";
import PlanetsPage from "./pages/PlanetsPage.jsx";

import LoadingIndicator from "./components/LoadingIndicator.jsx";
import ErrorAlert from "./components/ErrorAlert.jsx";
import { useSpaceTravel } from "./context/SpaceTravelContext.jsx";

function App() {
  const { loading, globalError } = useSpaceTravel();

  return (
    <div className={styles["app"]}>
      <header className={styles["app__header"]}>
        <Link to="/" className={styles["app__title"]}>
          Space Travel Command
        </Link>

        <nav className={styles["app__nav"]}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? styles["app__nav-link--active"]
                : styles["app__nav-link"]
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/spacecrafts"
            className={({ isActive }) =>
              isActive
                ? styles["app__nav-link--active"]
                : styles["app__nav-link"]
            }
          >
            Spacecrafts
          </NavLink>
          <NavLink
            to="/planets"
            className={({ isActive }) =>
              isActive
                ? styles["app__nav-link--active"]
                : styles["app__nav-link"]
            }
          >
            Planets
          </NavLink>
        </nav>
      </header>

      {loading && (
        <div className={styles["app__loading"]}>
          <LoadingIndicator />
        </div>
      )}

      {globalError && (
        <div className={styles["app__error"]}>
          <ErrorAlert message={globalError} />
        </div>
      )}

      <main className={styles["app__main"]}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/spacecrafts" element={<SpacecraftsPage />} />
          <Route path="/spacecrafts/new" element={<SpacecraftConstructionPage />} />
          <Route
            path="/spacecrafts/:spacecraftId"
            element={<SpacecraftDetailPage />}
          />
          <Route path="/planets" element={<PlanetsPage />} />
          {/* redirect all unmatched routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
