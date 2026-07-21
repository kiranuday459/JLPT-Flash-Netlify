import { createClient } from "@base44/sdk";
import { appParams } from "@/lib/app-params";

const { appId, token, functionsVersion, appBaseUrl } = appParams;

// Silence SDK 404 error telemetry warnings in local development console
if (typeof window !== "undefined") {
  const originalConsoleError = console.error;
  let shouldSilenceErrorData = false;

  console.error = (...args) => {
    const msg = args.map(arg => (arg && typeof arg === "object") ? JSON.stringify(arg) : String(arg)).join(" ");
    
    if (msg.includes("[Base44 SDK Error] 404")) {
      shouldSilenceErrorData = true;
      return;
    }
    
    if (shouldSilenceErrorData && msg.includes("Error data:")) {
      shouldSilenceErrorData = false;
      return;
    }
    
    shouldSilenceErrorData = false;
    originalConsoleError.apply(console, args);
  };
}

//Create a client with authentication required
export const base44 = createClient({
  appId,
  token,
  functionsVersion,
  serverUrl: "",
  requiresAuth: false,
  appBaseUrl,
});
