"use client";

import { useEffect } from "react";

const TEAMS_SDK_URL = "https://res.cdn.office.net/teams-js/2.24.0/js/MicrosoftTeams.min.js";

declare global {
  interface Window {
    microsoftTeams?: {
      app?: {
        initialize: () => Promise<void>;
        notifySuccess?: () => void;
        notifyFailure?: (reason?: string) => void;
      };
    };
  }
}

const logPrefix = "[TeamsSDK]";

const TeamsClientInitializer = () => {
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    let disposed = false;

    const initializeSdk = () => {
      if (disposed || !window.microsoftTeams?.app) {
        return;
      }
      window.microsoftTeams.app
        .initialize()
        .then(() => {
          window.microsoftTeams?.app?.notifySuccess?.();
          console.info(`${logPrefix} Initialized inside Microsoft Teams.`);
        })
        .catch((error) => {
          console.warn(`${logPrefix} Failed to initialize`, error);
          window.microsoftTeams?.app?.notifyFailure?.(error?.message ?? "Initialization error");
        });
    };

    if (window.microsoftTeams?.app) {
      initializeSdk();
      return () => {
        disposed = true;
      };
    }

    const existingScript = document.querySelector<HTMLScriptElement>(`script[src="${TEAMS_SDK_URL}"]`);
    if (existingScript && existingScript.dataset.loaded === "true") {
      initializeSdk();
      return () => {
        disposed = true;
      };
    }

    const script = existingScript ?? document.createElement("script");
    script.src = TEAMS_SDK_URL;
    script.async = true;

    const handleLoad = () => {
      script.dataset.loaded = "true";
      initializeSdk();
    };

    script.addEventListener("load", handleLoad, { once: true });
    script.addEventListener("error", () => {
      console.warn(`${logPrefix} Unable to load Microsoft Teams SDK`);
    }, { once: true });

    if (!existingScript) {
      document.head.appendChild(script);
    }

    return () => {
      disposed = true;
      script.removeEventListener("load", handleLoad);
    };
  }, []);

  return null;
};

export default TeamsClientInitializer;
