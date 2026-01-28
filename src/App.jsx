import { useState } from "react";
import CyberSecurityAlertPopup from "./components/CyberSecurityAlertPopup";

function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <button
        onClick={() => setOpen(true)}
        className="px-6 py-3 bg-red-500 text-black rounded-xl font-bold"
      >
        Show Security Alert
      </button>

      <CyberSecurityAlertPopup
        open={open}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}

export default App;
