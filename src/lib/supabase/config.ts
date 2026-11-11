/**
 * Connexion Supabase. L'URL et la clé « publishable » sont publiques par conception
 * (la sécurité repose sur la Row Level Security) : on garde des valeurs par défaut
 * pour que l'app fonctionne même si les variables d'environnement manquent sur Vercel.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "https://qnqjosorqhrgoplvrqdh.supabase.co";
export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
  "sb_publishable_aUjFaVGFLmqKJt5BK00wwA_9Ju9tR9E";
