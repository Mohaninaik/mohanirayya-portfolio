
(function () {
    "use strict";

    const SUPABASE_URL = "YOUR_REAL_SUPABASE_PROJECT_URL";
    const SUPABASE_PUBLISHABLE_KEY = "YOUR_REAL_PUBLISHABLE_KEY";

    window.supabaseClient = null;

    if (!window.supabase || !window.supabase.createClient) {
        console.error("Supabase library not loaded.");
        return;
    }

    if (
        SUPABASE_URL.includes("https://xovezjujxrwwqefwuasp.supabase.co/rest/v1/") ||
        SUPABASE_PUBLISHABLE_KEY.includes("sb_publishable_RawP7FmQTjuxU5Ub22TMMA_jxGngLbl")
    ) {
        console.error("Supabase credentials are missing.");
        return;
    }

    try {
        window.supabaseClient = window.supabase.createClient(
            SUPABASE_URL,
            SUPABASE_PUBLISHABLE_KEY
        );

        console.log("Supabase initialized successfully.");

    } catch (error) {
        console.error("Supabase initialization error:", error);
    }
})();
