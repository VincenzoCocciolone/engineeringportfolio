import { useCallback, useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Page from '@/components/Page';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Projects from '@/pages/Projects';
import ProjectDetail from '@/pages/ProjectDetail';
import Skills from '@/pages/Skills';
import Contact from '@/pages/Contact';
import NotFound from '@/pages/NotFound';
import { projects } from '@/data/projects';

const validPaths = ['/', '/about', '/projects', '/skills', '/contact'];

function getPath(): string {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (validPaths.includes(path)) return path;
  if (path.startsWith('/projects/')) return path;
  return '/';
}

function App() {
  const [path, setPath] = useState<string>(getPath);

  useEffect(() => {
    const onPopState = () => setPath(getPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((next: string) => {
    setPath(next);
  }, []);

  const projectId = path.startsWith('/projects/')
    ? projects.find((p) => p.id === path.slice('/projects/'.length))?.id
    : undefined;

  let content: React.ReactNode;
  if (path === '/') content = <Home onNavigate={navigate} />;
  else if (path === '/about') content = <About />;
  else if (path === '/projects') content = <Projects onNavigate={navigate} />;
  else if (projectId)
    content = (
      <ProjectDetail
        project={projects.find((p) => p.id === projectId)!}
        onNavigate={navigate}
      />
    );
  else if (path === '/skills') content = <Skills />;
  else if (path === '/contact') content = <Contact />;
  else content = <NotFound onNavigate={navigate} />;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPath={path} />
      <div className="flex-1">
        <Page key={path} path={path}>
          {content}
        </Page>
      </div>
      <Footer />
    </div>
  );
}

export default App;
