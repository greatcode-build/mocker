import { Outlet } from "react-router";

const AuthenticationLayout = () => {
  return (
    <div className="w-screen h-screen overflow-hidden flex justify-center items-center relative">
      <Outlet />
    </div>
  );
};

export { AuthenticationLayout };
