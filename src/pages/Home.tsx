import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

type Props = {
  isDark: boolean;
};

const Home = ({ isDark }: Props) => {
  const { t } = useTranslation();

  const surfaceClass = isDark
    ? 'border-white/10 bg-white/[0.04]'
    : 'border-slate-200 bg-white';

  return (
    <section className={`mx-auto flex min-h-[calc(100vh-112px)] w-full max-w-6xl items-center px-2 py-16 sm:px-6 lg:py-24 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.35fr_0.65fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="space-y-7"
        >
          <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium ${isDark ? 'border-sky-400/30 bg-sky-400/10 text-sky-300' : 'border-sky-200 bg-sky-50 text-sky-700'}`}>
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {t('home_availability')}
          </div>

          <div className="space-y-4">
            <p className={`text-sm font-semibold uppercase tracking-[0.22em] ${isDark ? 'text-sky-300' : 'text-sky-700'}`}>
              {t('home_eyebrow')}
            </p>
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              {t('home_title')}
            </h1>
            <h2 className={`max-w-2xl text-xl font-medium leading-relaxed sm:text-2xl ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {t('home_subtitle')}
            </h2>
          </div>

          <div className={`max-w-2xl space-y-3 text-base leading-8 sm:text-lg ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            <p>{t('home_intro1')}</p>
            <p>{t('home_intro2')}</p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/projects"
              className="rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:-translate-y-0.5 hover:bg-sky-700"
            >
              {t('home_btn_project')}
            </Link>
            <Link
              to="/about"
              className={`rounded-xl border px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${isDark ? 'border-white/20 text-slate-100 hover:bg-white/10' : 'border-slate-300 text-slate-700 hover:bg-white'}`}
            >
              {t('home_btn_about')}
            </Link>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className={`rounded-3xl border p-6 shadow-xl shadow-slate-900/5 sm:p-8 ${surfaceClass}`}
        >
          <p className={`text-sm font-semibold uppercase tracking-[0.18em] ${isDark ? 'text-sky-300' : 'text-sky-700'}`}>
            {t('home_profile_title')}
          </p>
          <p className={`mt-3 text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {t('home_profile_heading')}
          </p>
          <p className={`mt-3 text-sm leading-7 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {t('home_profile_description')}
          </p>
          <div className="mt-7 border-t border-current/10 pt-5">
            <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.16em] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {t('home_core_skills')}
            </p>
            <div className="flex flex-wrap gap-2">
              {['JavaScript', 'React', 'TypeScript', 'HTML', 'CSS'].map((skill) => (
                <span
                  key={skill}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium ${isDark ? 'bg-sky-400/10 text-sky-200' : 'bg-sky-50 text-sky-800'}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
};

export default Home;
