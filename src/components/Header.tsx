import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MdWbSunny, MdNightlight } from 'react-icons/md';
import { useState } from 'react';

interface HeaderProps {
  isDark: boolean;
  setIsDark: (value: boolean) => void;
}

const Header = ({ isDark, setIsDark }: HeaderProps) => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleLanguage = () => {
    const newLang = i18n.language.startsWith('en') ? 'zh' : 'en';
    i18n.changeLanguage(newLang);
    setIsMenuOpen(false);
  };

  const linkClass = `text-sm font-medium transition hover:text-sky-500 ${isDark ? 'text-slate-300' : 'text-slate-600'}`;

  return (
    <header className={`sticky top-0 z-50 border-b backdrop-blur-xl ${isDark ? 'border-white/10 bg-slate-950/90' : 'border-slate-200 bg-white/90'}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setIsMenuOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 text-sm font-bold text-white">
            JC
          </span>
          <span>
            <span className={`block text-base font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Julia Chu</span>
            <span className={`block text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Web Developer</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          <Link className={linkClass} to="/">{t('home')}</Link>
          <Link className={linkClass} to="/about">{t('about')}</Link>
          <Link className={linkClass} to="/projects">{t('projects')}</Link>
          <Link className={linkClass} to="/contact">{t('contact')}</Link>
          <div className="flex items-center gap-3 border-l border-current/15 pl-6">
            <button onClick={toggleLanguage} className={linkClass} aria-label="Switch language">
              {t('switch_lang')}
            </button>
            <button
              onClick={() => setIsDark(!isDark)}
              className={`rounded-lg p-2 transition hover:bg-slate-500/10 ${isDark ? 'text-amber-300' : 'text-slate-600'}`}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <MdWbSunny size={19} /> : <MdNightlight size={19} />}
            </button>
          </div>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button onClick={toggleLanguage} className={`rounded-lg px-2 py-2 text-sm font-medium ${linkClass}`}>
            {t('switch_lang')}
          </button>
          <button
            onClick={() => setIsDark(!isDark)}
            className={`rounded-lg p-2 ${isDark ? 'text-amber-300' : 'text-slate-600'}`}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <MdWbSunny size={19} /> : <MdNightlight size={19} />}
          </button>
          <button
            className={`rounded-lg px-2 py-2 text-xl ${isDark ? 'text-white' : 'text-slate-800'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? '×' : '☰'}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className={`border-t px-6 py-4 md:hidden ${isDark ? 'border-white/10 bg-slate-950' : 'border-slate-200 bg-white'}`} aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-6xl flex-col gap-4">
            <Link className={linkClass} to="/" onClick={() => setIsMenuOpen(false)}>{t('home')}</Link>
            <Link className={linkClass} to="/about" onClick={() => setIsMenuOpen(false)}>{t('about')}</Link>
            <Link className={linkClass} to="/projects" onClick={() => setIsMenuOpen(false)}>{t('projects')}</Link>
            <Link className={linkClass} to="/contact" onClick={() => setIsMenuOpen(false)}>{t('contact')}</Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
