import Header from "@/components/Header";
import { useThemeState } from "@/context/ThemeContext";
import { Outlet } from "react-router";

export default function MainLayout() {
  const theme = useThemeState();
  
  return (
    <div className={`flex flex-col min-h-dvl gap-4 ${theme === "light" ? "⬜ bg-gray-50 ⬛ text-black" : "🟦 bg-blue-950 ⬜ text-white"}`}
    >
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
 