"use client";

import { useEffect } from "react";

export default function MaintenanceRedirect() {
  useEffect(() => {
    let active = true;
    let checking = false;

    async function checkMaintenance() {
      if (checking || !active) return;

      checking = true;

      try {
        const response = await fetch("/api/site-status", {
          cache: "no-store",
        });

        if (!response.ok) return;

        const result = await response.json();

        if (active && result.success && !result.maintenanceMode) {
          window.location.replace("/");
        }
      } catch (error) {
        console.error("Maintenance status check failed:", error);
      } finally {
        checking = false;
      }
    }

    checkMaintenance();

    const interval = window.setInterval(checkMaintenance, 3000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  return null;
}
