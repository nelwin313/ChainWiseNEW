import { createBrowserRouter } from "react-router-dom";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { Records } from "./components/Records";
import { AuditLogs } from "./components/AuditLogs";
import { AIMonitoring } from "./components/AIMonitoring";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/records",
    Component: Records,
  },
  {
    path: "/audit-logs",
    Component: AuditLogs,
  },
  {
    path: "/ai-monitoring",
    Component: AIMonitoring,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
