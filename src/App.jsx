import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import DashboardLayout from "./components/DashboardLayout";
import DocumentList from "./components/DocumentList";
import DocumentEditor from "./components/DocumentEditor";

export default function App() {
  // Global auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <>
      <Routes>
        {/* Public Route */}
        <Route
          path="/login"
          element={<Login setIsAuthenticated={setIsAuthenticated} />}
        />

        {/* Private Parent Route */}
        <Route
          path="/app"
          element={
            <DashboardLayout
              isAuthenticated={isAuthenticated}
              setIsAuthenticated={setIsAuthenticated}
            />
          }
        >
          {/* Default nested route → /app */}
          <Route index element={<DocumentList />} />

          {/* /app/edit */}
          <Route path="edit" element={<DocumentEditor />} />
        </Route>

        {/* Catch-all Redirect */}
        <Route path="*" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
      </Routes>
    </>
  );
}
