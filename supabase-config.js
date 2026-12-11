
(function () {
    "use strict";

    const SUPABASE_URL =
        "https://xovezjujxrwwqefwuasp.supabase.co/rest/v1/";

    const SUPABASE_PUBLISHABLE_KEY =
        "sb_publishable_RawP7FmQTjuxU5Ub22TMMA_jxGngLbl";

    window.supabaseClient = null;

    if (!window.supabase ||
        typeof window.supabase.createClient !== "function") {
        console.error("Supabase library not loaded.");
        return;
    }

    if (SUPABASE_PUBLISHABLE_KEY.includes("sb_publishable_RawP7FmQTjuxU5Ub22TMMA_jxGngLbl")) {
        console.error("Publishable key is missing.");
        return;
    }

    try {
        window.supabaseClient = window.supabase.createClient(
            SUPABASE_URL,
            SUPABASE_PUBLISHABLE_KEY
        );

        console.log("Supabase initialized successfully.");

    } catch (error) {
        console.error("Supabase initialization failed:", error);
    }
})();
