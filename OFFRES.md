# Brief — Page « Offres » | Abdoulaye Patawala

## 🎯 Objectif
Créer une page « Offres » ultra professionnelle, qui présente clairement les 2 offres d'Abdoulaye (Pack Démarrage et Pack Signature). Cette page doit pouvoir être envoyée à des clients par WhatsApp, par email, ou en lien direct. Elle doit inspirer confiance dès la première seconde et convertir.

## 🎨 Contexte du site
- **Positionnement :** Architecte Web & Automatisation.
- **Public cible :** Entreprises, cabinets, professions libérales, académies.
- **Ton :** Institutionnel, premium, clair, rassurant.
- **Thème :** Respecte scrupuleusement le thème existant du site (couleurs, typographie, arrondis, halos dorés, etc.). Regarde les pages `/` et `/services` pour t'aligner sur le design. Inspire-toi des meilleures pages "Pricing" (Stripe, Linear, Vercel) pour le niveau de finition.

## 📖 Contenu

### En-tête
- Badge : « Mes Offres »
- Titre : « Choisissez votre point de départ. »
- Sous-titre : « Que vous souhaitiez tester le marché ou déployer une plateforme complète, j'ai la formule adaptée à votre ambition. »

### Offre 1 : Pack Démarrage
- **Badge :** « Pour démarrer »
- **Sous-titre :** « Votre présence en ligne, simplement et rapidement. »
- **Prix principal :** « 12 € / an » (Euro en principal)
- **Prix secondaire :** « ≈ 8 000 FCFA / an » (FCFA en secondaire)
- **Note :** « Frais de réservation de votre nom de domaine (.com) uniquement. »
- **Features :**
  - Maquette de site prête à l'emploi
  - Nom de domaine professionnel .com
  - Bouton WhatsApp connecté
  - Hébergement web rapide et sécurisé
- **Avertissement :** « Modèle fixe. Les modifications sur-mesure et la gestion de dossiers ne sont pas incluses. »
- **CTA :** « Discuter du Pack Démarrage » → `https://wa.me/22962278090?text=Bonjour%20Abdoulaye%2C%20je%20suis%20int%C3%A9ress%C3%A9%20par%20le%20Pack%20D%C3%A9marrage.%20Pouvons-nous%20en%20discuter%20%3F`

### Offre 2 : Pack Signature (mise en avant)
- **Badge flottant :** « ⭐ Recommandé »
- **Badge interne :** « Solution complète »
- **Sous-titre :** « Votre plateforme complète, automatisée et sécurisée. »
- **Prix principal :** « 230 € » (Euro en principal, dégradé doré)
- **Prix secondaire :** « ≈ 150 000 FCFA » (FCFA en secondaire)
- **Note :** « Devis personnalisé selon la complexité de votre projet. »
- **Features :**
  - Design 100% personnalisé (vos photos, vos couleurs)
  - Formulaire de devis intelligent
  - Espace privé sécurisé (clients, commandes)
  - Automatisation des tâches (n8n, IA, WhatsApp)
  - Accompagnement technique de 3 mois
- **CTA :** « Démarrer mon Pack Signature » → `https://wa.me/22962278090?text=Bonjour%20Abdoulaye%2C%20je%20souhaite%20discuter%20du%20Pack%20Signature.%20Voici%20mon%20projet%20%3A%20`

### CTA final
- Texte : « Vous hésitez entre les deux formules ? Discutons-en ensemble. »
- Bouton : « Discuter sur WhatsApp » → `https://wa.me/22962278090?text=Bonjour%20Abdoulaye%2C%20je%20souhaite%20discuter%20de%20vos%20offres.`

## 🚫 Contraintes
- Pas de prix en FCFA uniquement. Toujours afficher l'Euro en principal et le FCFA en secondaire.
- Pas de « Nos offres ». Toujours « Mes offres ».
- Pas de sections supplémentaires (témoignages, FAQ, etc.) sur cette page. Elle doit rester focus sur les 2 offres.
- Rester cohérent avec le thème visuel existant.

## ✅ Critères de validation
- [ ] La page présente exactement 2 offres.
- [ ] Les prix sont en Euro en principal, en FCFA en secondaire.
- [ ] Le Pack Signature est visuellement mis en avant.
- [ ] Chaque carte a un CTA qui pointe vers WhatsApp avec un message pré-rempli spécifique.
- [ ] Il y a un CTA final sous les deux cartes.
- [ ] Le design est cohérent avec le reste du site.
- [ ] La page est responsive (mobile first).
- [ ] Aucun texte en anglais.
- [ ] Les liens WhatsApp fonctionnent.

## 📁 Fichiers à créer / modifier
- `src/app/offres/page.tsx` (créer la page).
- Ajouter un lien vers `/offres` dans la Navbar (desktop et menu mobile).
- Ajouter un lien vers `/offres` dans le Footer (si présent).
- Ajouter l'URL `/offres` dans le sitemap (`src/app/sitemap.ts`).
- Ajouter l'URL `/offres` dans les métadonnées SEO (`generatePageMetadata`).

## 💡 Inspiration
Le design doit rappeler les pages pricing de Stripe, Linear ou Vercel : clair, aéré, avec une hiérarchie visuelle forte, et une mise en avant subtile de l'offre premium.