import { useState } from "react";
import Layout from "./Layout/Layout";
import UserPanel from "./UserPanel/UserPanel";
import LoginPage from "./LoginPage/LoginPage";
import HomePage from "./components/template/HomePage";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginPage, setShowLoginPage] = useState(false);

  return (
    <Layout isLoggedIn={isLoggedIn} setShowLoginPage={setShowLoginPage} setIsLoggedIn={setIsLoggedIn}>
      {!isLoggedIn ? (
        showLoginPage ? <LoginPage setIsLoggedIn={setIsLoggedIn} setShowLoginPage={setShowLoginPage} /> : <HomePage />
      ) : (
        <UserPanel setIsLoggedIn={setIsLoggedIn} />
      )}
    </Layout>
  );
}

export default App;
