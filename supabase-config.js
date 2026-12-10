/*
 * Supabase browser configuration.
 * Replace both values below with the values from Supabase → Project Settings → API.
 * Use the Project URL and Publishable key (or legacy anon key).
 * NEVER put a service_role / secret key in this public file.
 */
(function () {
    const SUPABASE_URL = "PASTE_YOUR_SUPABASE_PROJECT_URL_HERE";
    const SUPABASE_PUBLISHABLE_KEY = "PASTE_YOUR_SUPABASE_PUBLISHABLE_KEY_HERE";

    const isValidHttpUrl = (value) => {
        try {
            const parsed = new URL(value);
            return (parsed.protocol === "https:" || parsed.protocol === "http:") &&
                parsed.hostname.length > 0 &&
                !parsed.hostname.includes("PASTE_YOUR");
        } catch (_) {
            return false;
        }
    };

    if (!isValidHttpUrl(SUPABASE_URL) ||
        !SUPABASE_PUBLISHABLE_KEY ||
        SUPABASE_PUBLISHABLE_KEY.includes("PASTE_YOUR")) {
        window.supabaseClient = null;
        console.warn("Supabase is not connected yet. Add your real Project URL and Publishable key in js/supabase-config.js.");
        return;
    }

    if (!window.supabase || typeof window.supabase.createClient !== "function") {
        window.supabaseClient = null;
        console.error("Supabase JS library did not load. Check your internet connection or CDN script.");
        return;
    }

    window.supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );
})();
