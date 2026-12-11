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
        SUPABASE_URL.includes("YOUR-") ||
        SUPABASE_PUBLISHABLE_KEY.includes("YOUR-")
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
