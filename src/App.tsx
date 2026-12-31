import React, { useMemo } from "react";
import { OverlayView } from "./components/OverlayView";
import { SettingsView } from "./components/SettingsView";

export const App: React.FC = () => {
  const view = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("view") === "overlay" ? "overlay" : "settings";
  }, []);

  return view === "overlay" ? <OverlayView /> : <SettingsView />;
};

export default App;
