import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Login from "../auth/Login";
import Register from "../auth/Register";
import Dashboard from "../pages/Dashboard";

import Roles from "../admin/Roles";
import Permissions from "../admin/Permissions";
import AssignPermission from "../admin/AssignPermission";
import AssignRole from "../admin/AssignRole";

import ProtectedRoute from "./ProtectedRoute";
import AdminLayout from "../admin/layouts/AdminLayout";

function AppRoute() {
    return (
        <BrowserRouter>
            <Toaster position="top-right" />

            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/sign-up" element={<Register />} />

                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute adminOnly={true}>
                            <AdminLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route path="roles" element={<Roles />} />
                    <Route path="permissions" element={<Permissions />} />
                    <Route path="assign-permission" element={<AssignPermission />} />
                    <Route path="assign-role" element={<AssignRole />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoute;