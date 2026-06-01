"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { supabase } from "@/lib/supabase";

export default function StoreInitializer() {
  const initializeStore = useStore((s) => s.initializeStore);
  const router = useRouter();

  useEffect(() => {
    const checkAuthAndInit = async () => {
      if (supabase) {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          router.push("/login");
          return;
        }
      }
      
      // Initialize store with tenant-scoped tables
      await initializeStore();
    };

    checkAuthAndInit();

    // Listen to real-time authentication changes (e.g. sign-out triggers redirect)
    if (supabase) {
      const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
        if (event === "SIGNED_OUT") {
          router.push("/login");
        } else if (event === "SIGNED_IN" && session) {
          await initializeStore();
        }
      });
      return () => {
        subscription.unsubscribe();
      };
    }
  }, [initializeStore, router]);

  return null;
}
