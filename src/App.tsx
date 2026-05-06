import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login.tsx";
import MachineMonitoring from "./pages/MachineMonitoring.tsx";
import TechProfile from "./pages/TechProfile.tsx";
import Ranking from "./pages/Ranking.tsx";
import InterventionScanner from "./pages/InterventionScanner.tsx";
import Settings from "./pages/Settings.tsx";
import NotFound from "./pages/NotFound.tsx";
import Navigation from "./components/Navigation.tsx";

const queryClient = new QueryClient();

const ProtectedLayout = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <div className="pb-20">
        {children}
      </div>
      <Navigation />
    </>
  );
};

const AppContent = () => (
  <Routes>
    <Route path="/login" element={<Login />} />
    
    <Route path="/" element={<ProtectedLayout><MachineMonitoring /></ProtectedLayout>} />
    <Route path="/tech" element={<ProtectedLayout><TechProfile /></ProtectedLayout>} />
    <Route path="/ranking" element={<ProtectedLayout><Ranking /></ProtectedLayout>} />
    <Route path="/intervention" element={<ProtectedLayout><InterventionScanner /></ProtectedLayout>} />
    <Route path="/settings" element={<ProtectedLayout><Settings /></ProtectedLayout>} />
    
    <Route path="*" element={<NotFound />} />
  </Routes>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
