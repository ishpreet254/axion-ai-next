"use client";

import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase/browser";

// undefined = still checking, null = signed out, object = signed in session.
export function useSession() {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) {
      queueMicrotask(() => setSession(null));
      return undefined;
    }
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active) setSession(data.session ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => setSession(next ?? null));
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  return session;
}
