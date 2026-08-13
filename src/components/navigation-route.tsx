import { mainRoutes } from "@/lib";
import { cn } from "@/lib/utils";
import { NavLink } from "react-router";

interface NavigationRoutesProps {
  isMobile: boolean;
}

const NavigationRoutes = ({ isMobile }: NavigationRoutesProps) => {
  return (
    <ul
      className={cn(
        "flex items-center gap-6",
        isMobile && "items-start flex-col gap-4",
      )}
    >
      {mainRoutes.map((route) => (
        <NavLink
          key={route.href}
          to={route.href}
          className={({ isActive }) =>
            cn(
              "text-base text-neutral-600",
              isActive && "text-neutral-900 font-semibold",
            )
          }
        >
          {route.label}
        </NavLink>
      ))}
    </ul>
  );
};

export { NavigationRoutes };
