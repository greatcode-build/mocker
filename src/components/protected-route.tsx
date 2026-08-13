import { LoaderIcon } from "@/components/loader";
import { useAuth } from "@clerk/react";
import { Navigate } from "react-router";

const ProtectedRoutes = ({ children }: { children: React.ReactNode }) => {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return <LoaderIcon />;
  }
  if (!isSignedIn) {
    return <Navigate to="/sign-in" replace />;
  }
  return children;
};

export { ProtectedRoutes };
