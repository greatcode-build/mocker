import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { cn } from "@/lib/utils";
import { Outlet } from "react-router";

const ProtectedLayout = () => {
  return (
    <div className="w-full flex flex-col h-screen">
      <Header />
      <div className={cn("mx-auto px-4 md:px-6 py-4 w-full grow")}>
        <main className="grow">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
};

export { ProtectedLayout };
