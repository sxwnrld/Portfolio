import ContactCTA from "../_components/ContactCTA";
import PageHeader from "../_components/PageHeader";
import ProjectGrid from "../_components/ProjectGrid";
import { projects } from "../_data/projects";

export const metadata = {
  title: "Projets",
  description: "Les projets de Sawwan Akrour en développement web et en cybersécurité.",
};

export default function ProjetsPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${projects.length} projets`}
        title="Mes projets."
        intro="Des sites web faits à l’IIM, des études de cybersécurité faites à NEXA, et un projet perso de déploiement."
      />

      <ProjectGrid projects={projects} />

      <ContactCTA />
    </>
  );
}
