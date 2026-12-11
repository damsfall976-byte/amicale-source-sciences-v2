import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://ffckcvgnjujpfwnnbnlm.supabase.co";
const SUPABASE_KEY = "sb_publishable_tRdD2ig_RxpVlU5yEpBwJg_OWg64Vas";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

console.log("Connexion Supabase initialisée !");

const { data, error } = await supabase
  .from("actualites")
  .select("*")
  .order("date_publication", { ascending: false });

const liste = document.getElementById("liste-actualites");

if (error) {
  liste.textContent = "Impossible de charger les actualités.";
  console.error(error);
} else if (data.length === 0) {
  liste.textContent = "Aucune actualité pour le moment.";
} else {
  liste.innerHTML = "";

  data.forEach((actualite) => {
    const article = document.createElement("article");
    article.className = "card";

    const titre = document.createElement("h3");
    titre.textContent = actualite.titre;

    const contenu = document.createElement("p");
    contenu.textContent = actualite.contenu;

    article.appendChild(titre);
    article.appendChild(contenu);
    liste.appendChild(article);
  });
}
