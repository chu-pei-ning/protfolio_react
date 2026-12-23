import { FaGithub } from 'react-icons/fa';
import { BiLinkExternal } from 'react-icons/bi';
import type { Project } from '../data/projects';
import { useTranslation } from 'react-i18next';

type Props = {
  project: Project;
  isDark: boolean;
};

const ProjectCard = ({ project, isDark }: Props) => {
  const { t } = useTranslation();
  const cardClass = isDark
    ? 'border-white/10 bg-white/[0.04] text-slate-100'
    : 'border-slate-200 bg-white text-slate-900';

  return (
    <article className={`overflow-hidden rounded-3xl border shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10 ${cardClass}`}>
      <div className={`aspect-[16/9] overflow-hidden ${isDark ? 'bg-slate-900' : 'bg-slate-100'}`}>
        <img
          src={isDark ? project.imageDark : project.imageLight}
          alt={t(project.titlekey)}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-500 hover:scale-[1.02]"
        />
      </div>
      <div className="p-6">
        <h2 className="text-xl font-bold">{t(project.titlekey)}</h2>
        <p className={`mt-2 min-h-12 text-sm leading-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          {t(`${project.titlekey}_description`)}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {project.techs.map((icon, index) => (
            <span key={index} className={`flex h-9 w-9 items-center justify-center rounded-lg ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>
              {icon}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-4 border-t border-current/10 pt-4 text-sm font-semibold">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sky-600 transition hover:text-sky-700 dark:text-sky-300"
          >
            <FaGithub /> GitHub
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sky-600 transition hover:text-sky-700 dark:text-sky-300"
            >
              <BiLinkExternal /> Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
