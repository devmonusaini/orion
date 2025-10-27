import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard";
import TokenCreator from "./pages/Dashboard/TokenCreator";
import CreateLiquidity from "./pages/Dashboard/CreateLiquidity";
import SwapToken from "./pages/Dashboard/SwapToken";
import RemoveLiquidity from "./pages/Dashboard/RemoveLiquidity";
import BurnToken from "./pages/Dashboard/BurnToken";
import Leaderboard from "./pages/Dashboard/Leaderboard";
import Navbar from "./Components/Navbar";
import { useEffect, useState } from "react";
import CreateLiquidityAMMV4 from "./Pages/Dashboard/CreateLiquidityAMMV4";

function App() {
  const [navToggle, setNavToggle] = useState(false);

  useEffect(() => {
    // Function to check screen width and set sidebar state
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setNavToggle(true); // ✅ Auto show when width <= 1024
      } else {
        setNavToggle(false); // ✅ Hide on wider screens
      }
    };

    // Run once when the component mounts
    handleResize();

    // Add listener for window resizing
    window.addEventListener("resize", handleResize);

    // Cleanup listener on unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <>
      <Navbar setNavToggle={setNavToggle} />
      <Routes>
        {/* Dashboard with nested routes */}
        <Route
          path="/"
          element={
            <Dashboard setNavToggle={setNavToggle} navToggle={navToggle} />
          }
        >
          <Route index element={<Navigate to="token-creator" replace />} />
          <Route path="token-creator" element={<TokenCreator />} />
          <Route path="create-liquidity" element={<CreateLiquidity />} />
          <Route
            path="create-v4-liquidity"
            element={<CreateLiquidityAMMV4 />}
          />
          <Route path="swap-token" element={<SwapToken />} />
          <Route path="remove-liquidity" element={<RemoveLiquidity />} />
          <Route path="burn-token" element={<BurnToken />} />
          <Route path="leaderboard" element={<Leaderboard />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
