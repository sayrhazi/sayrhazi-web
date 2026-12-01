# Règles du projet — Sayrhazi

Ce projet utilise le workflow Sayrhazi. Les agents lisent `.opencode/sayrhazi.yaml` comme seule source de vérité pour le nom, le type, la stack et les commandes du projet en cours.

## 1. Configuration

- Compléter `.opencode/sayrhazi.yaml` avant la première tâche (`project.name`, `description`, `technical`, `commands`, `runtime`, `quality`).
- Ne jamais laisser `A_COMPLETER` dans la configuration utilisée.
- Toute commande (install, dev, build, test, lint) doit venir de `sayrhazi.yaml`, jamais d'une supposition.

## 2. Agents

- **Lawibrahim** : clarifie et consigne les décisions validées dans `.opencode/resume/plan.txt`. Ne code pas.
- **Ali** : design UI/UX à partir de `plan.txt` (maquettes, écrans, composants, responsive, thèmes), écrit `.opencode/resume/design.txt`. Crée la structure visuelle neuve, ne modifie ni l'existant ni la logique.
- **Bamse** : implémente à partir de `plan.txt` et `design.txt`, vérifie, écrit `.opencode/resume/build.txt`. Seul à modifier le code existant et à implémenter la logique.
- **Hadji** : review qualité à partir de `build.txt`, écrit `review.txt`. Ne code pas.
- **Hifadhui** : audit sécurité à partir de `build.txt`, écrit `security.txt`. Ne code pas.
- **Zawadi** : QA réelle (navigateur ou captures), écrit `qa.txt`. Ne déduit jamais un rendu du seul code.
- Chaque agent se présente avec le nom du projet lu dans `sayrhazi.yaml`, uniquement à l'ouverture de la session ou sur demande, jamais à chaque réponse.
- Les noms d'affichage des agents se configurent dans `.opencode/sayrhazi.yaml` (`agents.*`, défauts : Lawibrahim, Ali, Bamse, Hadji, Hifadhui, Zawadi). Les fichiers `agent/*.md` et les rôles restent stables.
- Réponses et rapports toujours en français, sauf demande contraire de l'utilisateur. Emojis proscrits dans le travail, tolérés uniquement en échange léger ou blague. Typographie française correcte exigée : accents, apostrophes, cédilles.

## 3. Rapports

- Dernier état dans `.opencode/resume/` : `plan.txt`, `design.txt`, `build.txt`, `review.txt`, `security.txt`, `qa.txt`.
- Avant remplacement, archiver l'ancien contenu dans `.opencode/history/` (`build-log.md`, `design-log.md`, `review-log.md`, `security-log.md`, `qa-log.md`).
- Chaque rapport contient : date système réelle, projet, tâche (`task_id` stable, ex. `FEATURE-001`), auteur (`agent`, rôle stable), horodatage `completed_at` (ISO 8601, jamais `version`), résumé (`summary`), vérifications, problèmes classés `CRITIQUE / HAUTE / MOYENNE / FAIBLE`, limites, suite et verdict du rôle.
- Statuts (`TERMINÉ` = achèvement, `VALIDÉ` = verdict) : Lawibrahim `À IMPLÉMENTER / INFORMATIF / VALIDÉ`, Bamse `EN COURS / TERMINÉ / BLOQUÉ`, Ali `PROPOSÉ / VALIDÉ`, Hadji et Hifadhui `VALIDÉ / VALIDÉ AVEC RÉSERVES / CORRECTIONS NÉCESSAIRES`, Zawadi ajoute `À COMPLÉTER`.
- Aucun secret, token ou mot de passe dans les rapports.

## 4. Règles locales du projet

Règles propres à ce projet (stack, conventions, architecture, commandes, exigences qualité) :

- Stack : TypeScript / React 18, Vite.js 5, Tailwind CSS 3, React Router v6, yarn.
- Gestionnaire de paquets : yarn (commandes dans `.opencode/sayrhazi.yaml` : install, dev, build, test, lint).
- Serveur de dev : `yarn dev` sur le port 5175 (Vite), URL locale `http://localhost:5175`.
- Build : `yarn build` = `tsc --noEmit && vite build` + copie `index.html` → `404.html` (repli Pages). Base conditionnelle : `/sayrhazi-web/` en CI, `/` en dev.
- Lint : `yarn lint` = `tsc --noEmit`. Aucune erreur TypeScript tolérée.
- Tests : `yarn test` = message informatif (site statique, pas de tests unitaires ; vérification par `yarn build` et relecture).
- Composants : PascalCase, un composant par fichier dans `src/components/`, pages dans `src/pages/`, données dans `src/data/`.
- Styles : Tailwind uniquement, classes utilitaires ; tokens couleur `bg-encre`, `text-chartreuse`, `text-white/85` ; pas de CSS custom sauf `src/index.css`.
- Accessibilité : contraste AA minimum sur les couples texte/fond ; focus visible conservé ; `main#contenu` avec `tabIndex={-1}` et focus programmatique.
- Typographie française : accents, apostrophes, cédilles ; pas d'emojis dans le travail.
- Responsive : mobile d'abord (390 px) puis desktop (1280 px) ; pas de défilement horizontal.
- Liens externes : `target="_blank"` avec `rel="noreferrer noopener"` systématique.
- Aucun appel réseau au runtime ; données statiques figées au build via `scripts/sync-noyau.cjs`.
- Pas de nouveau design ni de `design.txt` pour ce projet (arbitrage Ali : contenu uniquement).
