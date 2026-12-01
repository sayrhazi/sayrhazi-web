import { AGENTS_DETAILLES } from "../data/agents";
import HeroAgents from "../components/HeroAgents";
import SectionAgent from "../components/SectionAgent";

export default function Agents() {
  return (
    <>
      <HeroAgents />
      <div className="grille-pointee-sombre bg-encre">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-12 sm:px-6">
          {AGENTS_DETAILLES.map((agent, index) => (
            <SectionAgent key={agent.nom} agent={agent} index={index} />
          ))}
          <section className="rounded-xl border border-white/20 bg-encre p-6 text-white" aria-labelledby="titre-modeles">
            <h2 id="titre-modeles" className="text-2xl font-bold">Modèles par agent</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              Chaque agent déclare son modèle dans le frontmatter de sa fiche (<code>model:</code> dans
              <code> core/agents/&lt;rôle&gt;/instructions.md</code>, régénéré vers <code>runtimes/opencode/agents/*.md</code>).
              Le watcher passe toujours ce modèle en <code>--model</code> : la fiche est la seule source de vérité.
              Le registre <code>.opencode/models.yaml</code> porte la fenêtre de contexte par modèle (sans entrée,
              le dashboard affiche <code>n/d</code>). Un modèle se change en éditant la fiche, jamais un paramètre
              d'exécution.
            </p>
          </section>
          <section className="rounded-xl border border-white/20 bg-encre p-6 text-white" aria-labelledby="titre-ordre">
            <h2 id="titre-ordre" className="text-2xl font-bold">Ordre courant</h2>
            <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-white/85">
{`Projet existant, tâche visuelle : Lawibrahim → Ali → Bamse → Hadji
Projet vierge                   : Lawibrahim → Bamse (squelette) → Ali → Bamse → Hadji
Tâche non visuelle              : Lawibrahim → Bamse → Hadji`}
            </pre>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              Ali n'intervient que si la tâche a une composante visuelle, et toujours après que la structure
              d'accueil existe. Hifadhui intervient si risque de sécurité, Zawadi si le rendu doit être observé.
            </p>
          </section>
          <section className="rounded-xl border border-white/20 bg-encre p-6 text-white" aria-labelledby="titre-identite">
            <h2 id="titre-identite" className="text-2xl font-bold">Identité visuelle</h2>
            <ul className="mt-3 space-y-1 text-sm leading-relaxed text-white/85">
              <li>Lawibrahim <code>#8B5CF6</code> · Ali <code>#3B82F6</code> · Bamse <code>#22C55E</code></li>
              <li>Hadji <code>#F59E0B</code> · Hifadhui <code>#EF4444</code> · Zawadi <code>#14B8A6</code></li>
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              Chaque agent se présente en mentionnant le nom du projet (<code>project.name</code>), son type, sa
              stack et le workflow Sayrhazi — uniquement à l'ouverture de la session ou sur demande explicite.
            </p>
            <p className="mt-3 font-mono text-xs text-white/60">
              Source :{" "}
              <a href="https://github.com/sayrhazi/sayrhazi/blob/main/docs/agents.md" target="_blank" rel="noreferrer noopener" className="text-chartreuse hover:underline">
                docs/agents.md ↗
              </a>
              {" "}du noyau. Données figées au build.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
