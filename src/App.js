import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Groups from "./pages/Groups";
import GroupExpenses from "./pages/GroupExpenses";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./components/AppLayout";
import Settlement from "./pages/Settlement";
import AuthPage from "./pages/AuthPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<AuthPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Groups />} />
            <Route path="/groups/:groupId" element={<GroupExpenses />} />
            <Route path="/groups/:groupId/settlement" element={<Settlement />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
