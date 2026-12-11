(function () {
    "use strict";

    const SUPABASE_URL = "https://YOUR-PROJECT-ID.supabase.co";
    const SUPABASE_PUBLISHABLE_KEY = "YOUR-ACTUAL-PUBLISHABLE-KEY";

    window.supabaseClient = null;

    if (!window.supabase) {
        console.error("Supabase library not loaded.");
        return;
    }

    if (
        SUPABASE_URL.includes("xovezjujxrwwqefwuasp-") ||
        SUPABASE_PUBLISHABLE_KEY.includes("sb_secret_VgGpYbjVgearrUNQJg5eRQ_aXzVmR2U-")
    ) {
        console.error("Please add your actual Supabase credentials.");
        return;
    }

    window.supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );

    console.log("Supabase client initialized.");
})();
