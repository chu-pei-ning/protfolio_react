import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { useTranslation } from 'react-i18next';

type Props = {
  isDark: boolean;
};

const Projects = ({ isDark }: Props) => {
  const { t } = useTranslation();

  return (
    <section className={`mx-auto min-h-[calc(100vh-112px)] w-full max-w-6xl px-2 py-12 sm:px-6 sm:py-16 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
      <header className="mb-10 max-w-2xl">
        <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.2em] ${isDark ? 'text-sky-300' : 'text-sky-700'}`}>
          {t('projects_eyebrow')}
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {t('project_title')}
        </h1>
        <p className={`mt-4 text-base leading-7 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          {t('projects_intro')}
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.titlekey} project={project} isDark={isDark} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
