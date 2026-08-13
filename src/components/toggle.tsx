import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { NavigationRoutes } from "./navigation-route";
import { NavLink } from "react-router";
import { cn } from "@/lib/utils";
import { useAuth } from "@clerk/react";

const Toggle = () => {
  const { userId } = useAuth();

  return (
    <Sheet>
      <SheetTrigger className="black md:hidden">
        <Menu size={18} />
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle />
          <nav className="gap-3 flex flex-col items-start">
            <NavigationRoutes isMobile={true} />
            {userId && (
              <NavLink
                to={"/generate"}
                className={({ isActive }) =>
                  cn(
                    "text-base text-neutral-600",
                    isActive && "text-neutral-900 font-semibold",
                  )
                }
              >
                Take an interview
              </NavLink>
            )}
          </nav>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
};

export { Toggle };
