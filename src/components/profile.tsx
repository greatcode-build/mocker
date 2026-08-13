import { useAuth, UserButton } from "@clerk/react";
import { LoaderIcon } from "./loader";
import { Button } from "./ui/button";
import { Link } from "react-router";

const Profile = () => {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded)
    return (
      <div className="flex items-center">
        <LoaderIcon />
      </div>
    );
  return (
    <div className="flex items-center gap-6">
      {isSignedIn ? (
        <UserButton afterSignOutUrl="/" />
      ) : (
        <Link to={"/sign-in"}>
          <Button className="bg-[#FC5800] text-black font-semibold" size={"sm"}>
            Get Started
          </Button>
        </Link>
      )}
    </div>
  );
};

export { Profile };
