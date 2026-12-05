# DESIGN.md — « Le plan d'architecte »

Site d'Abdoulaye Patawala, architecte web & automatisation. Le site doit se lire comme une planche d'architecte : clair, précis, silencieux.

## Principes
1. **Épuré.** Une idée par écran. Titre de 6 mots maximum, une phrase d'appui. Pas de paragraphes sur la home.
2. **Authentique.** Ton factuel, première personne, jamais vendeur. Aucun chiffre ou témoignage non vérifiable.
3. **Précis.** La structure se voit : fines lignes, numérotation, étiquettes techniques.
4. **Accessible à tous.** Contraste AA minimum, focus visible, navigation clavier, mobile d'abord.

## Couleurs (jetons sémantiques)
| Jeton | Valeur | Usage |
|---|---|---|
| `paper` | `#F3EFE7` | Fond principal |
| `paper-2` | `#EAE5DA` | Fond de surface secondaire |
| `ink` | `#14110F` | Texte, titres |
| `ink-2` | `#4A443E` | Texte secondaire (contraste ≥ 7:1 sur paper) |
| `rule` | `#14110F` à 14 % | Lignes fines, séparateurs |
| `accent` | `#B93015` | Unique couleur d'accent : liens, CTA, repères |
| `accent-dark` | `#8E2410` | Survol des boutons |
| `accent-ink` | `#FFFFFF` | Texte sur accent |

Règles : un seul accent. Pas de dégradé, pas de halo flou, pas d'ombre portée décorative. Pas de mode sombre pour l'instant.

## Typographie
- **Titres et texte** : Bricolage Grotesque (variable `--font-bricolage`). Titres en graisse 600, interlettrage serré.
- **Étiquettes techniques** : IBM Plex Mono (variable `--font-plex-mono`), petites capitales, 12 à 13 px, interlettrage large. Exemple : `PROJET 01 · LMS · 6 JOURS`.
- Corps de texte minimum 16 px. Pas de texte sous 12 px.

## Mise en page
- Grille de 12 colonnes, conteneur 1200 px, gouttière 16 px mobile / 32 px desktop.
- Chaque section est une « planche » : un filet horizontal en haut, un numéro `01` à `06` en mono, un titre court.
- Espacement vertical généreux : 96 px à 160 px entre planches.
- Rayons : 0 à 4 px. Les angles vifs sont voulus.

## Composants
- **Bouton principal** : fond `accent`, texte blanc, survol `accent-dark`, rectangle, flèche `→`. Un seul nom partout : « Parler de mon projet ».
- **Bouton secondaire** : lien souligné, flèche.
- **Fiche projet** : image large, légende mono (numéro · type · durée), titre, une ligne de résultat.
- **Offre** : colonne avec filet, nom, prix, 3 lignes maximum.

## Mouvement
Discret : apparition par fondu court (200 à 300 ms), soulignement qui se dessine au survol. Respect de `prefers-reduced-motion`.

## À ne pas faire
Noir et or, halos, dégradés, cartes arrondies empilées, icônes décoratives, étoiles de notation, compteurs de preuve sociale sans source.
