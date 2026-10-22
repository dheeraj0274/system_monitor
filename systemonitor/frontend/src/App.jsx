
import { useState } from "react";
import ConsentScreen from "./components/onboarding/ConsentScreen";
import AgentConnectionScreen from "./components/onboarding/AgentConnectionScreen";
import Dashboard from "./pages/Dashboard";

const CONSENT_KEY = "syspulse-consent-v1";

function hasConsent() {
  try {
    const saved = localStorage.getItem(CONSENT_KEY);
    return saved ? JSON.parse(saved).accepted === true : false;
  } catch {
    return false;
  }
}

export default function App() {
  const [consented, setConsented] = useState(hasConsent);
  const [connected, setConnected] = useState(false);

  function acceptTerms() {
    try {
      localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({
          accepted: true,
          version: 1,
          acceptedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Do not proceed if consent cannot be saved.
      return;
    }

    setConsented(true);
  }

  if (!consented) {
    return <ConsentScreen onAccept={acceptTerms} />;
  }

  if (!connected) {
    return (
      <AgentConnectionScreen
        onConnected={() => setConnected(true)}
      />
    );
  }

  return <Dashboard />;
}
