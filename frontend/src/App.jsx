import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/common/ProtectedRoute";
import ErrorBoundary from "./components/common/ErrorBoundary";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import FarmDetails from "./pages/FarmDetails";
import Recommendations from "./pages/Recommendations";
import CropKnowledgeBase from "./pages/CropKnowledgeBase";
import Analytics from "./pages/Analytics";
import DeepAnalytics from "./pages/DeepAnalytics";
import WhatIfSimulator from "./pages/WhatIfSimulator";
import NotFound from "./pages/NotFound";
import CropHistory from "./pages/CropHistory";
import AddFarm from "./pages/AddFarm";

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <Routes>

            <Route path="/" element={<LandingPage />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/farms/:id"
              element={
                <ProtectedRoute>
                  <FarmDetails />
                </ProtectedRoute>
              }
            />

            <Route
              path="/farms/:farmId/recommendations"
              element={
                <ProtectedRoute>
                  <Recommendations />
                </ProtectedRoute>
              }
            />

            <Route
              path="/farms/:farmId/whatif"
              element={
                <ProtectedRoute>
                  <WhatIfSimulator />
                </ProtectedRoute>
              }
            />

            <Route
              path="/farms/:farmId/deep-analytics"
              element={
                <ProtectedRoute>
                  <DeepAnalytics />
                </ProtectedRoute>
              }
            />

            <Route
              path="/crops"
              element={
                <ProtectedRoute>
                  <CropKnowledgeBase />
                </ProtectedRoute>
              }
            />

            <Route
              path="/analytics"
              element={
                <ProtectedRoute>
                  <Analytics />
                </ProtectedRoute>
              }
            />
          <Route
  path="/farms/:farmId/crop-history"
  element={
    <ProtectedRoute>
      <CropHistory />
    </ProtectedRoute>
  }
/>

<Route
  path="/farms/new"
  element={
    <ProtectedRoute>
      <AddFarm />
    </ProtectedRoute>
  }
/>
            <Route path="*" element={<NotFound />} />

          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;