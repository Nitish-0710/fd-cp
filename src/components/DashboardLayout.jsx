import { Outlet } from "react-router-dom";
import AppSidebar from "@/components/AppSidebar";
import AppNavbar from "@/components/AppNavbar";

const DashboardLayout = () => {
  return (
    <div className="flex h-screen w-full overflow-hidden">
      <AppSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AppNavbar />
        <main className="flex-1 overflow-y-auto p-6 bg-background">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
