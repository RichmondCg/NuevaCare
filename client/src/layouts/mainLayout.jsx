import React from "react";
import { Outlet } from "react-router-dom";
import AiAssistant from "../components/AiAssistant";

function MainLayout() {
  return (
    <>
      <Outlet />
      <AiAssistant />
    </>
  );
}

export default MainLayout;
