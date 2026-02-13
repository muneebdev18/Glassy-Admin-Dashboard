"use client";

import { useState, useEffect } from "react";
import SplashScreen from "@/components/auth/SplashScreen";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [showSplash, setShowSplash] = useState(true);

  // The SplashScreen component handles the timeout and redirect logic to /auth/login
  // We just need to render it.
  
  return (
    <main className="min-h-screen bg-background">
      <SplashScreen />
    </main>
  );
}
