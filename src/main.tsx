import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router"; // Import the router
import App from "./App";
import "./index.css";

// TooltipProvider is required by SidebarMenuButton tooltips
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/providers/auth-provider";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <TooltipProvider>
          <App />
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);