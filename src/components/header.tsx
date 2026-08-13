import { cn } from "@/lib/utils";
import { useAuth } from "@clerk/react";
import { Link, NavLink } from "react-router";
import { NavigationRoutes } from "./navigation-route";
import { Profile } from "./profile";
import { Toggle } from "./toggle";

const Header = () => {
  const { userId } = useAuth();
  return (
    <header
      className={cn("w-full border-b duration-150 transition-all ease-in-out")}
    >
      <div className={cn("mx-auto px-4 md:px-6 py-2 w-full grow")}>
        <div className="flex w-full items-center gap-4">
          <Link to={"/"}>
            <img
              src="/logo.png"
              alt="logo"
              className="min-w-10 min-h-10 object-contain w-10 h-10"
            />
          </Link>
          <nav className="hidden md:flex items-center gap-3">
            <NavigationRoutes isMobile={false} />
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
          <div className="ml-auto flex items-center gap-6">
            <Profile />
            <Toggle />
          </div>
        </div>
      </div>
    </header>
  );
};

export { Header };
