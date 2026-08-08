import { BrowserRouter as Router, Routes, Route } from "react-router";
import { PublicLayout } from "./layouts/public-layout";
import { HomePage } from "./components/home";
import { AuthenticationLayout } from "./layouts/auth-layout";
import { SignInPage } from "./components/sign-in";
import { SignUpPage } from "./components/sign-up";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
        </Route>
        <Route element={<AuthenticationLayout />}>
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />
        </Route>
      </Routes>
    </Router>
  );
};

export { App };
