import { Outlet } from "react-router-dom";
import { Header } from "./Header";  // ✅ Fixed import
import { Footer } from "./Footer";  // ✅ Fixed import

export const MainLayour = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};
