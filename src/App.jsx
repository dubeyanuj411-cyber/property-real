import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { PropertyProvider } from "./context/PropertyContext";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <PropertyProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </PropertyProvider>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;