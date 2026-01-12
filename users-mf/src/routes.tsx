import { Routes, Route } from "react-router";
import UserPage from "./UserPage";
import { User } from "./store";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element= {<UserPage />} />
    </Routes>
  );
}
