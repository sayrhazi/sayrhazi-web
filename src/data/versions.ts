export interface EntreeVersion {
  version: string;
  date: string;
  points: string[];
  liens?: { nom: string; href: string }[];
}

/* Liste figée au build depuis CHANGELOG.md du noyau à la release 0.17.3 (2026-11-28).
   Synchronisée par scripts/sync-noyau.cjs (prebuild) ou figée manuellement.
   Aucun appel réseau au runtime : ces données sont statiques. */

export const VERSIONS: EntreeVersion[] = [
  {
    version: "0.17.3",
    date: "2026-11-28",
    points: [
      "Suppression du hook postinstall (vérification d'environnement).",
      "Fix Ctrl+C sur sayrhazi server : le thread watcher est désormais daemon (il ne bloque plus la sortie du processus) et les sorties d'opencode serve passent en DEVNULL (évite le blocage des pipes).",
      "sayrhazi remove retire aussi agent_sync.py (résidu legacy).",
      "watch-work.py : retrait de la gestion Ctrl+C dans la boucle (le serveur est désormais le seul point de contrôle).",
    ],
  },
  {
    version: "0.17.2",
    date: "2026-11-28",
    points: [
      "Noyau runtime léger : watch-work.py, services.py, sayrhazi-modules.py, sayrhazi-serveur.py, agent_sync.py et static/ ne sont plus copiés dans .opencode/.",
      "Nouvelle commande sayrhazi upgrade (machine) pour mettre à jour le noyau via npm.",
      ".opencode/.gitignore géré (entrées OpenCode + state/, backup/, __pycache__/, *.pyc), idempotent.",
    ],
  },
  {
    version: "0.17.1",
    date: "2026-11-28",
    points: [
      "Fix checker/tunda : controls: {review: OK, ...} est désormais lu comme un mapping.",
      "Config : agents.designer et agents.builder sont retirés au profit de agents.builder-front / agents.builder-back.",
      "Dashboard : l'indicateur d'usage du contexte repart de 0 % à l'ouverture d'une nouvelle discussion, sans reprendre la session quittée.",
    ],
  },
  {
    version: "0.17.0",
    date: "2026-11-24",
    points: [
      "CLI : sayrhazi [chemin] (dont sayrhazi .) installe depuis le noyau puis contrôle.",
      "Retrait de build.txt et design.txt : watcher, état, contrôles, schéma et fiches agents passent à backend.txt/frontend.txt (repli backend.txt TERMINÉ -> Hadji).",
      "Watcher : chaîne automatique sans Bamse quand Ali est en auto: true (déclenchement sur frontend.txt VALIDÉ).",
      "Dashboard : activité du jour lue dans le journal, bulles lancées par le watcher et agents en cours identifiés, tokens affichés même sans fenêtre connue.",
      "sayrhazi server aligne .opencode/models.yaml sur le catalogue OpenCode (modèles encore proposés, gratuits en tête).",
    ],
  },
  {
    version: "0.16.0",
    date: "2026-11-14",
    points: [
      "Sayrhazi GUI : mentions @fichier.ext[#1-20] dans le composer (autocomplétion confinée au répertoire racine, coloration --accent), bouton + pour joindre des fichiers/répertoires comme parts file OpenCode, tooltip au survol dans « Sélectionner un modèle » (Entrées / Raisonnement).",
      "Sayrhazi GUI : bandeau d'erreur upstream (retry ambre avec countdown, erreur définitive rouge avec modal (i)), compaction silencieuse (badge « Compacting… »), questions/permissions de l'agent (bandeau multi-onglets + modal).",
      "Dashboard chat : bouton d'envoi à état explicite (■ en attente / ↑ au repos), interruption via POST /api/chat/session/:id/abort, foot « Interrompu » à l'arrêt.",
      "Dashboard chat : revert natif d'OpenCode (bouton ↩, modal Sayrhazi, bandeau « N message(s) reverted » au-dessus du composer, liste des fichiers avec +/-).",
      "Sayrhazi update : permission.question: \"ask\" et permission.external_directory: \"ask\" ajoutés dans .opencode/opencode.json (avec backup).",
      "Tests : tests/chat_frontend_sim.js et tests/test_core.py étendus (mentions, erreurs upstream, compaction, relais SSE).",
    ],
  },
  {
    version: "0.15.0",
    date: "2026-11-13",
    points: [
      "Serveur unifié sayrhazi-serveur.py (dashboard + watcher en un processus) et nouvelle sous-commande sayrhazi server.",
      "Dashboard chat refondu : création et suppression de discussions via l'API native OpenCode (sessionID réel, renommage automatique du titre par l'agent natif title), menu contextuel de suppression, flux SSE session.updated/session.deleted synchronisé avec la barre latérale, streaming token par token, indicateur « L'agent est en cours… », bouton d'envoi à état explicite (■ en attente, ↑ au repos), tableau Markdown avec bordures, bouton copy sur la bulle utilisateur, plus de discussions dupliquées dans la sidebar.",
      "Dashboard chat : durée des réponses = durée du tour (comme la TUI), pieds de message posés sur le message le plus récent du tour, streaming fluide en direct, rechargement global supprimé en fin de tour, ouverture d'une discussion existante en bas de page.",
      "Suppression de l'ancien dashboard terminal (watch-tui.py) et du dashboard web autonome (watch-web.py).",
      "Nouveau module interne sayrhazi-modules.py.",
      "Installation / mise à jour : engine/installer.py et engine/updater.py copient désormais sayrhazi-modules.py + serveur + statiques.",
      "Documentation : docs/chat-streaming.md ajouté.",
    ],
  },
  {
    version: "0.14.2",
    date: "2026-10-04",
    points: [
      "Dashboard web watch-web.py amélioré : interface HTML autonome avec sidebar, tableau de bord et rapports d'agents détaillés.",
      "Ajout de --port, --interval, --root et --once au pilote watch-web.py pour exécution autonome ou intégrée.",
      "Nouveau fichier statique static/app.js : affichage dynamique des agents, rapport détaillé par agent et journal du dernier jour travaillé.",
      "Ajout de static/index.html et static/style.css pour l'interface web autonome.",
      "sayrhazi update copie désormais watch-web.py et le dossier static/ dans les projets existants.",
    ],
  },
  {
    version: "0.14.1",
    date: "2026-10-04",
    points: [
      "Nouvel adaptateur watch-web.py : dashboard web sur http://localhost:8000 (python .opencode/watch-web.py).",
      "Lecture des rapports .opencode/resume/, état .opencode/state/workflow-state.yaml, journal .opencode/history/workflow-log.md et métriques d'appel chez OpenCode.",
      "Rafraîchissement automatique toutes les 2 secondes.",
    ],
  },
  {
    version: "0.14.0",
    date: "2026-10-22",
    points: [
      "Flux de tâche : déclarer le périmètre d'une étape dans plan.txt (frontend, backend ou fullstack) ; le scope pilote les contrôles requis.",
      "Rapports signés : Ali écrit frontend.txt et Bamse écrit backend.txt pour les scopes simples.",
      "Flux fullstack : la section frontend d'Ali dans fullstack.txt doit être terminée avant que Bamse n'écrive la sienne (verrou actif, non destructif).",
      "Migration des rôles : designer devient build-front (Ali) et builder devient build-back (Bamse) ; les anciens rapports restent lus (rétrocompatibilité).",
      "Archivage : Lawibrien archives plan.txt de façon idempotente, une entrée par task_id, après validation de tous les contrôles requis et verdict Hadji OK.",
      "Verrou moteur : Bamse est bloqué tant que la section frontend de fullstack.txt n'est pas terminée ; rework ciblé si fichiers modifiés.",
      "Tests : TestScope, TestFullstack, TestFullstackWatcher, TestArchive, TestRework, TestFullstackFlow ont été ajoutés.",
    ],
    liens: [
      {
        nom: "Automatisation — flux, verrou et archivage",
        href: "https://github.com/sayrhazi/sayrhazi/blob/main/docs/automation.md",
      },
      {
        nom: "Rapports — statuts et validation",
        href: "https://github.com/sayrhazi/sayrhazi/blob/main/docs/reports.md",
      },
    ],
  },
  {
    version: "0.13.3",
    date: "2026-10-20",
    points: [
      "Modèle par agent mis à jour : le modèle personnalisé d'un agent n'est plus écrasé à l'update, et il est aussi propagé dans ~/.opencode/agent (là où OpenCode le lit au lancement).",
      "CLI : le postinstall du paquet indique comment exécuter les commandes indépendantes du profil, sans sourçage manuel.",
      "Fiches agents : le modèle par défaut par fiche est remplacé par longcat-2.5-preview-free, avec un commentaire pointant vers .opencode/models.yaml.",
      "Windows : le script de profil PowerShell ne fournit plus la fonction sayrhazi (npm suffit ; plus de CallDepthOverflow sur sayrhazi --version).",
    ],
    liens: [
      {
        nom: "Installation — CLI et mise à jour",
        href: "https://github.com/sayrhazi/sayrhazi/blob/main/docs/installation.md",
      },
    ],
  },
  {
    version: "0.13.2",
    date: "2026-10-16",
    points: [
      "Documentation : section Linux/macOS complétée par les trois pièges rencontrés à l'usage.",
      "Dashboard : le panneau de détail était invisible alors qu'il était écrit.",
      "Dashboard : les horaires du détail affichaient créée 0s · active 0s pour tout le monde.",
      "Dashboard : le détail affichait — comme état pour tout agent, y compris ceux dont la colonne État indique attente.",
      "Dashboard : une session ouverte depuis plus de 24 h affichait 2903m11s.",
      "Dashboard : la ligne sélectionnée ne revient plus à la première ligne au rafraîchissement.",
      "Dashboard : panneau de détail sous le tableau, suivant la ligne sélectionnée (flèches ou clic, aucune touche supplémentaire).",
      "tunda sayrhazi vérifie enfin le dashboard, qu'il ignorait complètement.",
      "engine/installer.py installe désormais .opencode/models.yaml.",
    ],
  },
  {
    version: "0.13.1",
    date: "2026-10-16",
    points: [
      "Nouveau binaire npm sayrhazi-tui : dashboard sans profil terminal, disponible sur le PATH dès l'installation.",
      "Profil tui : premier argument pris comme projet, racine résolue en remontant, flags transmis tels quels.",
      "Dashboard en deux blocs : session affichée d'un côté, agrégats projet de l'autre, légende en en-tête.",
      "Sortie --once sans fuite du balisage Textual, alignement des colonnes corrigé, avec tests.",
    ],
  },
  {
    version: "0.13.0",
    date: "2026-10-15",
    points: [
      "Fin du --session et des seuils : session neuve par appel avec run_id unique, plus de lecture de base ni de rotation.",
      "Nouveau registre core/runtime/models.yaml : fenêtre de contexte par modèle, modèle absent affiché n/d.",
      "Modèle par agent dans les fiches : chaque agent porte son model, payant compris.",
      "Bloc session: retiré du template sayrhazi.yaml et du schéma, configs existantes acceptées sans effet.",
      "docs/automation.md refait (sessions, dashboard) et rapport comme unique mémoire de l'agent.",
      "Dashboard : jauge et tokens en deux colonnes distinctes, alignement verrouillé par test.",
      "Dashboard : session affichée la plus récemment active, plus la plus récemment créée.",
      "Dashboard : contexte à zéro ignoré, dernière valeur réelle conservée.",
      "Dashboard : compaction sans cas particulier, baisse normale affichée.",
      "6 nouveaux tests : appels simultanés, base inaccessible, modèle absent, cache dominant, migration session:, reprise pilotée par les rapports.",
    ],
  },
  {
    version: "0.12.3",
    date: "2026-10-14",
    points: [
      "Lawibrahim exige un cahier des charges d'abord : sur projet neuf, cherche cahier-des-charges.md, SPEC.md ou spec.md, le demande s'il est absent, le lit une fois puis seulement en cas d'ambiguïté.",
      "npm : le postinstall indique comment sourcer les fonctions terminal depuis le paquet installé.",
      "Fonctions de profil : Sayrhazi, tunda, update, info et remove pour Ubuntu, Sayrhazi et sayrhazi coexistent.",
      "CLI harmonisé : sayrhazi nu installe et contrôle dans --project, --version affiche la version.",
    ],
  },
  {
    version: "0.12.2",
    date: "2026-10-14",
    points: [
      "Profil versionné Sayrhazi-Profile.ps1 : fonctions sourcées depuis le dépôt, flags routés vers le CLI.",
      "Zéro chemin machine en dur : README.md et docs/installation.md passent à npm et clone génériques.",
    ],
  },
  {
    version: "0.12.1",
    date: "2026-10-14",
    points: [
      "CLI : sayrhazi --version affiche la version au lieu d'une erreur, y compris sans commande.",
    ],
  },
  {
    version: "0.12.0",
    date: "2026-10-12",
    points: [
      "Reprise après interruption avec --continue : marqueur d'arrêt propre, diagnostic puis reprise du travail inachevé.",
      "Dashboard TUI watch-tui.py avec textual : interface réelle, tableau des six agents, journaux et mode --once.",
      "Nouveau stage rework_qa : un qa.txt à compléter rappelle Bamse automatiquement, avec garde anti-boucle.",
      "Correction des sessions : baselines à zéro à l'adoption d'une session neuve.",
      "Coupe-circuit quota : vague mise en pause dès qu'un agent renvoie quota ou limite de débit.",
    ],
  },
  {
    version: "0.11.1",
    date: "2026-10-10",
    points: [
      "Sessions OpenCode : une session par tâche et par agent, attribution déterministe et rotation suivie.",
      "Cloisonnement d'écriture en session partagée : chaque agent ne produit que son rapport.",
      "Rotation préventive avant saturation et rapport produit malgré le timeout.",
      "Lecture frugale imposée aux six fiches agents.",
    ],
  },
  {
    version: "0.11.0",
    date: "2026-10-06",
    points: [
      "Bannière info sayrhazi en bleu pour le terminal uniquement.",
      "Sessions OpenCode partagées : une session par tâche, usage réel lu dans la base locale, rotation à session.max_usage.",
      "Dossier .opencode/backup/ dédié aux sauvegardes de configuration horodatées.",
    ],
  },
  {
    version: "0.10.1",
    date: "2026-10-05",
    points: [
      "Classification des échecs dans le moteur : quota sans retry, réseau avec backoff, autres erreurs journalisées.",
    ],
  },
  {
    version: "0.10.0",
    date: "2026-10-05",
    points: [
      "Services séparés : les serveurs vivent hors des agents via services.py, santé HTTP et journaux capturés.",
    ],
  },
  {
    version: "0.9.0",
    date: "2026-10-05",
    points: [
      "Parallélisme : étapes éligibles lancées ensemble, bornées par workflow.max_parallel_agents, convergence journalisée.",
    ],
  },
  {
    version: "0.8.0",
    date: "2026-10-05",
    points: [
      "Conditions : security et visual_qa automatiques sous condition, nouvelle étape rework, Ali toujours manuel.",
      "Verrou durci et BOM UTF-8 toléré partout.",
    ],
  },
  {
    version: "0.7.0",
    date: "2026-10-04",
    points: [
      "Moteur généralisé : watch-work.py piloté par workflow.yaml, déclenchement générique par rôle.",
    ],
  },
  {
    version: "0.6.0",
    date: "2026-09-26",
    points: [
      "Licence : passage à tous droits réservés pour l'avenir, versions déjà diffusées restant sous leur licence d'origine.",
      "État et reprise : .opencode/state/workflow-state.yaml, réconciliation en sept points et CLI --reconcile.",
    ],
  },
  {
    version: "0.5.0",
    date: "2026-09-26",
    points: [
      "Configuration déclarative : .opencode/workflow.yaml versionné, seule la revue automatique.",
    ],
  },
  {
    version: "0.4.2",
    date: "2026-09-26",
    points: ["Directive design Ali en quatre temps et protocole de recherche obligatoire."],
  },
  {
    version: "0.4.1",
    date: "2026-09-26",
    points: [
      "Bloc contrat machine exigé en tête de chaque rapport, minuteur visible du moteur.",
    ],
  },
  {
    version: "0.4.0",
    date: "2026-09-26",
    points: [
      "Contrats figés : TERMINÉ pour l'achèvement, VALIDÉ pour les verdicts, completed_at ISO et task_id stable.",
    ],
  },
  {
    version: "0.3.0",
    date: "2026-09-25",
    points: [
      "Présentation uniquement à l'ouverture ou sur demande, typographie française exigée.",
      "Bannière ASCII, remove sayrhazi interactif et nouvelle arborescence core, engine, cli et runtimes.",
    ],
  },
  {
    version: "0.2.4",
    date: "2026-09-22",
    points: ["Validation du schéma, six agents confirmés et MCP Playwright pré-câblé pour Ali et Zawadi."],
  },
  {
    version: "0.2.3",
    date: "2026-09-21",
    points: [
      "Schéma fonctionnel sans dépendance.",
    ],
  },
  {
    version: "0.2.2",
    date: "2026-09-20",
    points: [
      "Scaffolding initial proposé par Lawibrahim, identité visuelle des agents et configuration base de données clarifiée.",
    ],
  },
  {
    version: "0.2.1",
    date: "2026-09-20",
    points: ["Nouvelle commande update sayrhazi et comparaison de version dans tunda sayrhazi."],
  },
  {
    version: "0.2.0",
    date: "2026-09-19",
    points: ["Noms d'affichage des agents configurables par projet, fichiers et rôles stables."],
  },
  {
    version: "0.1.8",
    date: "2026-09-19",
    points: [
      "tunda sayrhazi vérifie d'abord si Sayrhazi est initialisé, verdict NON INSTALLE avec consigne sinon.",
    ],
  },
  {
    version: "0.1.7",
    date: "2026-09-19",
    points: [
      "validate-sayrhazi.py distingue échec d'installation, configuration incomplète et succès complet.",
    ],
  },
  {
    version: "0.1.6",
    date: "2026-09-19",
    points: [
      "Règle commune.",
    ],
  },
  {
    version: "0.1.5",
    date: "2026-09-19",
    points: [
      "Docs alignées sur l'état réel.",
    ],
  },
  {
    version: "0.1.4",
    date: "2026-09-19",
    points: [
      "Template sayrhazi.yaml.",
    ],
  },
  {
    version: "0.1.3",
    date: "2026-09-19",
    points: [
      "Nouveau check optionnel tunda sayrhazi (scripts/tunda.py + fonction profil).",
    ],
  },
  {
    version: "0.1.2",
    date: "2026-09-19",
    points: [
      "Install-Sayrhazi.ps1.",
      "validate-sayrhazi.py.",
    ],
  },
  {
    version: "0.1.1",
    date: "2026-09-19",
    points: [
      "Tous les agents se présentent avec project.name, type et stack lus dans sayrhazi.yaml.",
      "Correction Zawadi.",
      "template/AGENTS.md réécrit comme vrai template projet.",
      "Install-Sayrhazi.ps1 copie désormais opencode.json.",
      "watch-work.py durci.",
    ],
  },
  {
    version: "0.1.0",
    date: "2026-09-15",
    points: ["Création du noyau portable Sayrhazi, rôles, modèle sayrhazi.yaml et script d'installation."],
  }
];
