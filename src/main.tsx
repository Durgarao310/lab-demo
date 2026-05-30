import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router"; // Import the router
import App from "./App";
import "./index.css";

// TooltipProvider is required by SidebarMenuButton tooltips
import { TooltipProvider } from "@/components/ui/tooltip";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <TooltipProvider>
        <App />
      </TooltipProvider>
    </BrowserRouter>
  </React.StrictMode>
);