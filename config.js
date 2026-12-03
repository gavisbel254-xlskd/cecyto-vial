// ===== CONFIGURACIÓN DE SUPABASE =====

const SUPABASE_URL = 'https://dxgegdukwhesiajwcwbo.supabase.co';
const SUPABASE_KEY = 'sb_publishable_DOdeIBhHDARzn8vAlzN73g_fuNkBRdv';

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);