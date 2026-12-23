import Header from "../components/Header";
import { Outlet } from "react-router-dom";
import { useEffect } from "react";

type Props = {
  isDark: boolean;
  setIsDark: (value: boolean) => void;
};

const Layout = ({ isDark, setIsDark }: Props) => {
  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark') {
      setIsDark(true);
    }
  }, [setIsDark]);

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <div className={`relative flex min-h-screen flex-col transition-colors duration-200 ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <Header isDark={isDark} setIsDark={setIsDark} />
      <main className="flex-1 px-5 sm:px-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
