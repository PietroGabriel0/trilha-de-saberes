const SUPABASE_URL = "https://wybhccsdphrghvxrlutn.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_IKXlRiYdLk5lxH5vSZ5W_A_ub4_QBUi";

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);