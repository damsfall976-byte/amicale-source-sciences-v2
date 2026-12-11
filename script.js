import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://ffckcvgnjujpfwnnbnlm.supabase.co";
const SUPABASE_KEY = "sb_publishable_tRdD2ig_RxpVlU5yEpBwJg_OWg64Vas";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

console.log("Connexion Supabase initialisée !");
const { data, error } = await supabase
  .from("actualites")
  .select("*");

console.log("Actualités :", data);
console.log("Erreur :", error);
