import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

type Props = {
  isDark: boolean;
};

const coreSkills = ['JavaScript', 'React', 'HTML', 'CSS', 'TypeScript'];
const projectTechnologies = [
  'Node.js',
  'Express.js',
  'MongoDB',
  'Astro',
  'Sass',
  'Tailwind CSS',
  'Git & GitHub',
  'Postman',
];

const About = ({ isDark }: Props) => {
  const { t } = useTranslation();
  const headingClass = isDark ? 'text-sky-300' : 'text-sky-700';
  const cardClass = isDark
    ? 'border-white/10 bg-white/[0.04]'
    : 'border-slate-200 bg-white';

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`mx-auto min-h-[calc(100vh-112px)] w-full max-w-5xl px-2 py-12 sm:px-6 sm:py-16 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}
    >
      <header className="mb-10 max-w-3xl">
        <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.2em] ${headingClass}`}>
          {t('about_eyebrow')}
        </p>
        <h1 className="mb-5 text-4xl font-bold tracking-tight sm:text-5xl">
          {t('about_title')}
        </h1>
        <p className={`text-lg leading-8 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          {t('about_lead')}
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <article className={`rounded-3xl border p-6 sm:p-8 ${cardClass}`}>
          <h2 className={`mb-5 text-xl font-bold ${headingClass}`}>
            {t('about_journey_title')}
          </h2>
          <div className={`space-y-4 text-base leading-8 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            <p>{t('about_p1')}</p>
            <p>{t('about_p2')}</p>
            <p>{t('about_p3')}</p>
            <p>{t('about_p4')}</p>
          </div>
        </article>

        <aside className={`rounded-3xl border p-6 sm:p-8 ${cardClass}`}>
          <h2 className={`mb-5 text-xl font-bold ${headingClass}`}>
            {t('about_education_title')}
          </h2>
          <p className="font-semibold">{t('about_education_name')}</p>
          <p className={`mt-2 text-sm leading-7 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {t('about_education_detail')}
          </p>
          <div className="mt-6 border-t border-current/10 pt-5">
            <h3 className={`mb-3 text-sm font-semibold uppercase tracking-[0.12em] ${headingClass}`}>
              {t('about_work_style_title')}
            </h3>
            <p className={`text-sm leading-7 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {t('about_work_style')}
            </p>
          </div>
        </aside>
      </div>

      <section className="mt-10">
        <div className="mb-5">
          <h2 className="text-2xl font-bold">{t('skills_title')}</h2>
          <p className={`mt-2 text-sm leading-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {t('skills_intro')}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className={`rounded-3xl border p-6 ${cardClass}`}>
            <h3 className={`mb-4 font-semibold ${headingClass}`}>
              {t('skills_core_title')}
            </h3>
            <div className="flex flex-wrap gap-2">
              {coreSkills.map((skill) => (
                <span key={skill} className={`rounded-lg px-3 py-2 text-sm font-medium ${isDark ? 'bg-sky-400/10 text-sky-200' : 'bg-sky-50 text-sky-800'}`}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className={`rounded-3xl border p-6 ${cardClass}`}>
            <h3 className={`mb-4 font-semibold ${headingClass}`}>
              {t('skills_exposure_title')}
            </h3>
            <div className="flex flex-wrap gap-2">
              {projectTechnologies.map((skill) => (
                <span key={skill} className={`rounded-lg px-3 py-2 text-sm font-medium ${isDark ? 'bg-white/10 text-slate-300' : 'bg-slate-100 text-slate-700'}`}>
                  {skill}
                </span>
              ))}
            </div>
            <p className={`mt-4 text-xs leading-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {t('skills_exposure_note')}
            </p>
          </div>
        </div>
      </section>
    </motion.section>
  );
};

export default About;
