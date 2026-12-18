import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { FriendProvider } from "./contexts/FriendContext.tsx";
import { ExpenseProvider } from "./contexts/ExpenseContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FriendProvider>
      <ExpenseProvider>
        {" "}
        <App />
      </ExpenseProvider>
    </FriendProvider>
  </StrictMode>,
);
