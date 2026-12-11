
/*
 * =========================================================
 * MOHAN IRAYYA WILDLIFE PHOTOGRAPHY
 * SUPABASE CONFIGURATION
 * =========================================================
 *
 * 1. Add your actual Supabase Project URL.
 * 2. Add your actual Supabase Publishable Key.
 * 3. Never use a Secret or Service Role key here.
 */

(function () {
    "use strict";

    // =====================================================
    // SUPABASE PROJECT CREDENTIALS
    // =====================================================

    const SUPABASE_URL = "PASTE_YOUR_SUPABASE_PROJECT_URL_HERE";

    const SUPABASE_PUBLISHABLE_KEY =
        "PASTE_YOUR_SUPABASE_PUBLISHABLE_KEY_HERE";


    // =====================================================
    // INITIALIZE GLOBAL CLIENT
    // =====================================================

    window.supabaseClient = null;


    // =====================================================
    // VALIDATE PROJECT URL
    // =====================================================

    function isValidHttpUrl(value) {
        try {
            const parsed = new URL(value);

            return (
                (parsed.protocol === "https:" ||
                 parsed.protocol === "http:") &&
                parsed.hostname.length > 0 &&
                !value.includes("PASTE_YOUR")
            );

        } catch (error) {
            return false;
        }
    }


    // =====================================================
    // CHECK CREDENTIALS
    // =====================================================

    if (
        !isValidHttpUrl(SUPABASE_URL) ||
        !SUPABASE_PUBLISHABLE_KEY ||
        SUPABASE_PUBLISHABLE_KEY.includes("PASTE_YOUR")
    ) {
        console.error(
            "Supabase configuration missing. Add your Project URL and Publishable Key."
        );

        return;
    }


    // =====================================================
    // CHECK SUPABASE JAVASCRIPT LIBRARY
    // =====================================================

    if (
        !window.supabase ||
        typeof window.supabase.createClient !== "function"
    ) {
        console.error(
            "Supabase JS library not loaded. Check the CDN script."
        );

        return;
    }


    // =====================================================
    // CREATE SUPABASE CLIENT
    // =====================================================

    try {

        window.supabaseClient = window.supabase.createClient(
            SUPABASE_URL,
            SUPABASE_PUBLISHABLE_KEY
        );

        console.log(
            "Supabase connected successfully!"
        );

    } catch (error) {

        window.supabaseClient = null;

        console.error(
            "Supabase initialization failed:",
            error
        );

    }

})();
