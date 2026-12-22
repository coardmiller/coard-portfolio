import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useParams, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header';
import ProjectCard from './components/ProjectCard';
import CaseStudy from './components/CaseStudy';
import RevealOnScroll from './components/RevealOnScroll';
import Noise from './components/Noise';
import Parallax from './components/Parallax';
import Preloader from './components/Preloader';
import { Project, ViewMode, ThemeMode } from './types';
import WeatherFavicon from './components/WeatherFavicon';

// Lazy-load routes that aren't needed on initial page load
const About = lazy(() => import('./components/About'));
const CV = lazy(() => import('./components/CV'));
const Reading = lazy(() => import('./components/Reading'));
const ExperimentsIndex = lazy(() => import('./components/ExperimentsIndex'));
const ExperimentView = lazy(() => import('./components/ExperimentView'));
const StyleGallery = lazy(() => import('./components/StyleGallery'));

// Coard Miller's Real Work
const projects: Project[] = [
  {
    id: '01',
    slug: 'shows',
    title: 'Shows',
    category: 'iOS App',
    year: '2026',
    image: '/images/shows-hero.jpg',
    heroVideo: '/videos/shows-hero.mp4',
    cardImage: '/images/shows-card.jpg',
    cardVideo: '/videos/shows-card.mp4',
    description: 'An iPhone journal for the concerts you’ve been to. It keeps the photos, setlist and notes from each one, and adds up who you’ve seen, where and how often. Released on the App Store in December 2026.',
    role: 'Product Designer & Developer',
    client: 'Freespace Apps',
    status: 'On the App Store',
    link: { label: 'getshows.app', href: 'https://getshows.app' },
    sections: [
      {
        title: 'The concert page',
        text: 'Concert photos end up in the camera roll and the setlist is on a website. Shows puts them on one page. The list uses your own photos, and the photo you tap becomes the top of the page, with pins, media, notes and the setlist under it.',
        image: '/images/shows-1.jpg',
        alt: 'Three iPhones: the Concerts list, a Zach Bryan concert page, and its setlist',
      },
      {
        title: 'Adding a concert',
        text: 'The form is one sentence: I saw ___ at ___ on ___. Type an artist, then a venue, city or year, and Shows finds the concert and its setlist. The blanks fill in as you go.',
        image: '/images/shows-2.jpg',
        video: '/videos/shows-2.mp4',
        alt: 'Screen recording: typing an artist and a venue, then choosing the concert with its setlist',
      },
      {
        title: 'Bringing in old concerts',
        text: 'In reviews of another concert tracker, people described moving years of concerts over from notes and spreadsheets. So Shows takes a pasted list, a spreadsheet, or an import from setlist.fm or Concert Archives. Concerts with a full date are ready to add. The rest go to Needs Review.',
        image: '/images/shows-3.jpg',
        alt: 'Two iPhones: a pasted list of concerts, and the six that are ready to add',
      },
      {
        title: 'Pins',
        text: 'There are 14 enamel pins to earn. Five are for how many times you’ve seen an artist, three are for miles traveled and six are for kinds of venue. They are 3D models made in Blender.',
        image: '/images/shows-4.jpg',
        alt: 'All 14 enamel pins, shaped like guitar picks',
      },
      {
        title: 'Stats and sharing',
        text: 'Stats opens with a few sentences about your concerts, then the charts. Any concert can be shared as a card made from your own photo.',
        image: '/images/shows-5.jpg',
        alt: 'Three iPhones: the Stats screen and two share cards',
      },
      {
        title: 'iPhone Duo',
        text: 'On the open iPhone Duo, the tab bar and buttons move to the right edge, so the content gets the full height.',
        image: '/images/shows-6.jpg',
        alt: 'The Stats screen on an open iPhone Duo',
      },
    ],
  },
  {
    id: '02',
    slug: 'nix',
    title: 'Nix',
    category: 'iOS App',
    year: '2026',
    image: '/images/nix-hero.jpg',
    heroVideo: '/videos/nix-hero.mp4',
    cardImage: '/images/nix-card.jpg',
    description: 'A to-don’t list for iPhone. Write down what you want to stop doing, and cross it off each day you don’t do it. It’s made with ADHD in mind: a short list, one tap a day and no streak to lose.',
    role: 'Product Designer & Developer',
    client: 'Freespace Apps',
    status: 'In TestFlight',
    link: { label: 'freespaceapps.com/nix', href: 'https://freespaceapps.com/nix' },
    sections: [
      {
        title: 'Totals instead of streaks',
        text: 'Many quit apps count the days since your last slip, so one bad night sets the number back to zero. Nix counts everything you’ve crossed off instead. A slip is marked on its own day, and the total stays where it was.',
        image: '/images/nix-1.jpg',
        alt: 'Two iPhones: the Today list, and ten weeks of history for one to-don’t',
      },
      {
        title: 'I’m Tempted',
        text: 'Research on habit plans found that “I will not” plans can backfire, while plans with a replacement did not. So each to-don’t can have something to do instead. Tap I’m Tempted and that is what you see for one minute, while Nix waits with you.',
        image: '/images/nix-2.jpg',
        video: '/videos/nix-2.mp4',
        alt: 'Screen recording: tapping I’m Tempted, the one-minute pause, then “Urge beaten”',
      },
      {
        title: 'The mascot',
        text: 'Nix starts as a rough rock and gets more polished as you cross things off: at 7, 30, 90 and 200. A slip doesn’t undo any of it. Each stage is modeled in Blender, with faces for being proud, sleepy, calm or determined.',
        image: '/images/nix-3.jpg',
        alt: 'The five stages of Nix: Rough, Pebble, Polished, Crystal and Gem',
      },
      {
        title: 'Color',
        text: 'The first version had serif headings on cream, and it looked generic. Now the type is SF Rounded at standard iOS sizes, and one color fills the whole app. There are eight to choose from, and the app icon and Nix change to match.',
        image: '/images/nix-4.jpg',
        video: '/videos/nix-4.mp4',
        alt: 'Screen recording: choosing between colors, with the whole app changing to match',
      },
      {
        title: 'iPhone Duo',
        text: 'Closed, the list and its controls fit on the outer screen. Open, the same controls stay on the right edge.',
        image: '/images/nix-5.jpg',
        alt: 'Nix on a closed and an open iPhone Duo',
      },
    ],
  },
  { 
    id: '03', 
    slug: 'style-studio',
    title: 'Lowe\'s Style Studio', 
    category: 'Spatial Computing', 
    year: '2024', 
    image: '/images/style-studio-hero.png',
    detailImages: [
      '/images/style-studio-1.png',
      '/images/style-studio-2.png',
      '/images/style-studio-3.png',
      '/images/style-studio-4.png',
      '/images/style-studio-5.png',
      '/images/style-studio-6.png',
      '/images/style-studio-7.png'
    ],
    description: 'A groundbreaking kitchen design experience built exclusively for Apple Vision Pro. Helping users visualize what a space could be before a single tile is laid.',
    role: 'Lead Product Designer',
    client: 'Lowe\'s Innovation Labs'
  },
  { 
    id: '04', 
    slug: 'in-store-mode',
    title: 'Lowe\'s In-Store Mode', 
    category: 'Mobile Product', 
    year: '2024', 
    image: '/images/in-store-hero.jpg',
    cardImage: '/images/in-store-1.jpg',
    detailImages: [
      '/images/in-store-1.jpg',
      '/images/in-store-2.jpg',
      '/images/in-store-3.jpg',
      '/images/in-store-hero.jpg'
    ],
    description: 'Helping customers quickly and easily navigate stores. Find products instantly, check inventory, and get to what you need in 112,000+ square feet.',
    role: 'Lead Product Designer',
    client: 'Lowe\'s Mobile'
  },
  { 
    id: '05', 
    slug: 'next-gen-concepts',
    title: 'Next Gen Design Concepts', 
    category: 'Design Exploration', 
    year: '2025', 
    image: '/images/nextgen-hero.jpg',
    detailImages: [
      '/images/nextgen-1.jpg',
      '/images/nextgen-2.jpg',
      '/images/nextgen-3.jpg',
      '/images/nextgen-hero.jpg'
    ],
    description: 'Creating the future of mobile e-commerce. Exploring AI-powered product discovery, conversational shopping, and seamless omnichannel experiences.',
    role: 'Lead Product Designer',
    client: 'Lowe\'s Mobile'
  },
  { 
    id: '06', 
    slug: 'union',
    title: 'Union.co', 
    category: 'Brand & Web', 
    year: '2020', 
    image: '/images/union-hero.jpg',
    detailImages: [
      '/images/union-hero.jpg',
      '/images/union-1.jpg',
      '/images/union-2.jpg',
      '/images/union-3.jpg'
    ],
    description: 'A modern design system and site for an established agency entering a new era. Balancing heritage with modernity, structure with creative freedom.',
    role: 'Design Lead',
    client: 'Union'
  },
  { 
    id: '07', 
    slug: 'nascar-next',
    title: 'NASCAR Next', 
    category: 'Platform Design', 
    year: '2016', 
    image: '/images/nascar-next-hero.png',
    detailImages: [
      '/images/nascar-next-hero.png',
      '/images/nascar-next-1.jpg',
      '/images/nascar-next-2.jpg',
      '/images/nascar-next-3.jpg'
    ],
    description: 'Creating a new home for some of NASCAR\'s rising talents. A platform that celebrates emerging drivers and connects them with the racing community.',
    role: 'Product Designer',
    client: 'NASCAR'
  },
  { 
    id: '08', 
    slug: 'boars-head',
    title: 'Boar\'s Head', 
    category: 'Interactive Sweepstakes Experience', 
    year: '2017', 
    image: '/images/boars-head-hero.jpg',
    detailImages: [
      '/images/boars-head1.0 Introduction.jpg',
      '/images/boars-head1.1 Main Screen Dropdown.jpg',
      '/images/boars-head1.2 Main Screen - Hover.jpg',
      '/images/boars-head2.0 Explore Asia.jpg',
      '/images/boars-head-1.jpg',
      '/images/boars-head-2.jpg',
      '/images/boars-head-3.jpg'
    ],
    description: 'Interactive product experiences for one of the largest deli purveyors in the US. Bringing their renowned craft and quality to digital',
    role: 'Product Designer',
    client: 'Boar\'s Head'
  },
];

// Scroll to top on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
};

// Project page component
const ProjectPage: React.FC<{ 
  projects: Project[]; 
  onBack: () => void;
  animationClass: string;
}> = ({ projects, onBack, animationClass }) => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const project = projects.find(p => p.slug === slug);
  
  if (!project) {
    return (
      <div className="pt-32 px-4 text-center">
        <h1 className="text-2xl">Project not found</h1>
        <button onClick={onBack} className="mt-4 underline">Go back</button>
      </div>
    );
  }
  
  const getNextProject = (currentProject: Project): Project => {
    const currentIndex = projects.findIndex(p => p.id === currentProject.id);
    const nextIndex = (currentIndex + 1) % projects.length;
    return projects[nextIndex];
  };
  
  const handleNext = (nextProject: Project) => {
    navigate(`/work/${nextProject.slug}`);
  };
  
  return (
    <main className={`relative z-10 ${animationClass}`}>
      <CaseStudy 
        project={project} 
        nextProject={getNextProject(project)}
        onNext={handleNext}
        onBack={onBack} 
      />
    </main>
  );
};

// Home page component
const HomePage: React.FC<{
  projects: Project[];
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  animationClass: string;
}> = ({ projects, viewMode, setViewMode, animationClass }) => {
  const navigate = useNavigate();
  
  const handleProjectClick = (project: Project) => {
    navigate(`/work/${project.slug}`);
  };

  const getProjectStyle = (index: number) => {
    const patternIndex = index % 6;
    switch (patternIndex) {
      case 0: return { gridClass: "md:col-span-3", aspectRatio: "aspect-square md:aspect-[3/4]" };
      case 1: return { gridClass: "md:col-span-4 md:col-start-5", aspectRatio: "aspect-square" };
      case 2: return { gridClass: "md:col-span-4", aspectRatio: "aspect-square md:aspect-[4/5]" };
      case 3: return { gridClass: "md:col-span-4", aspectRatio: "aspect-square md:aspect-video" };
      case 4: return { gridClass: "md:col-span-3 md:col-start-6", aspectRatio: "aspect-square md:aspect-[3/4]" };
      case 5: return { gridClass: "md:col-span-3 md:col-start-9", aspectRatio: "aspect-square" };
      default: return { gridClass: "md:col-span-4", aspectRatio: "aspect-square" };
    }
  };

  const ViewSwitcher = () => (
    <div className="flex gap-2 text-black dark:text-white items-center">
      <button 
        onClick={() => setViewMode('GRID')} 
        className={`hover:opacity-100 transition-opacity ${viewMode === 'GRID' ? 'opacity-100' : 'opacity-20'}`}
        aria-label="Grid View"
      >
        <svg width="9" height="9" viewBox="0 0 9 9" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <rect width="3.5" height="3.5"/>
            <rect x="5.5" width="3.5" height="3.5"/>
            <rect y="5.5" width="3.5" height="3.5"/>
            <rect x="5.5" y="5.5" width="3.5" height="3.5"/>
        </svg>
      </button>
      <button 
        onClick={() => setViewMode('LIST')} 
        className={`hover:opacity-100 transition-opacity ${viewMode === 'LIST' ? 'opacity-100' : 'opacity-20'}`}
        aria-label="List View"
      >
        <svg width="9" height="9" viewBox="0 0 9 9" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <rect width="9" height="3.5"/>
            <rect y="5.5" width="9" height="3.5"/>
        </svg>
      </button>
   </div>
  );

  return (
    <main className={`relative z-10 ${animationClass}`}>
      <div className="pt-32 px-4 md:px-6">
        
        <Parallax speed={0.75} className="mb-24 md:mb-32 max-w-5xl">
          <RevealOnScroll>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-light leading-[1.15] tracking-tight text-black dark:text-gray-100">
              Product designer pushing the boundaries of spatial computing and mobile experiences. I help people see their future before it exists.
            </h1>
          </RevealOnScroll>
        </Parallax>

        <div className="hidden md:grid grid-cols-12 gap-x-4 mb-8 font-sans text-xs uppercase tracking-tight sticky top-10 md:top-12 bg-white/95 dark:bg-[#121212]/95 backdrop-blur-sm z-30 py-4 items-center transition-all ease-out">
          <div className="col-span-3 opacity-60">
            WORKS 0{projects.length}
          </div>
          <div className="col-start-12 col-span-1 flex justify-end">
              <ViewSwitcher />
          </div>
        </div>

        <div className="md:hidden flex justify-between items-center mb-8 font-sans text-xs uppercase sticky top-10 bg-white/95 dark:bg-[#121212]/95 backdrop-blur-sm z-30 py-4 border-b border-gray-100 dark:border-white/10">
            <div className="opacity-60">WORKS 0{projects.length}</div>
            <ViewSwitcher />
        </div>

        <div className={`
          w-full min-h-[50vh] transition-all duration-700
          ${viewMode === 'GRID' ? 'grid grid-cols-1 md:grid-cols-12 gap-x-4 gap-y-16 md:gap-y-32' : ''}
          ${viewMode === 'LIST' ? 'flex flex-col gap-0' : ''}
        `}>
          {projects.map((project, index) => {
            const style = viewMode === 'GRID' ? getProjectStyle(index) : { gridClass: '', aspectRatio: 'aspect-[4/5]' };
            
            return (
              <RevealOnScroll key={project.id} delay={index * 50} className={viewMode === 'GRID' ? style.gridClass : 'w-full'}>
                <ProjectCard 
                    project={project} 
                    onClick={handleProjectClick} 
                    layout={viewMode === 'LIST' ? 'list' : 'grid'}
                    aspectRatio={style.aspectRatio}
                />
              </RevealOnScroll>
            );
          })}
        </div>

        <RevealOnScroll delay={200} className="mt-32">
          <CV />
        </RevealOnScroll>
        
        <RevealOnScroll delay={300}>
          <footer className="border-t border-black/10 dark:border-white/10 py-12 font-sans text-[10px] uppercase flex flex-wrap gap-x-6 gap-y-2 justify-between text-gray-400 dark:text-gray-600">
            <span>© 2026 Coard Miller</span>
            <span>built alongside polaris 🌟</span>
            <span>Charlotte, NC</span>
          </footer>
        </RevealOnScroll>
      </div>
    </main>
  );
};

// About page component
const AboutPage: React.FC<{ animationClass: string }> = ({ animationClass }) => (
  <main className={`relative z-10 ${animationClass}`}>
    <About />
  </main>
);

// Reading page component
const ReadingPage: React.FC<{ animationClass: string }> = ({ animationClass }) => (
  <main className={`relative z-10 ${animationClass}`}>
    <Reading />
  </main>
);

// Main App wrapper with router
const AppContent: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('GRID');
  const [animationClass, setAnimationClass] = useState('animate-in');
  const navigate = useNavigate();
  const location = useLocation();
  const isExperimentDetailPage = location.pathname.startsWith('/experiments/') && location.pathname !== '/experiments';
  const hideHeader = isExperimentDetailPage;
  
  // Settings State
  const [theme, setTheme] = useState<ThemeMode>(() => {
    return (localStorage.getItem('coard-miller-theme') as ThemeMode) || 'SYSTEM';
  });
  const [noiseEnabled, setNoiseEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem('coard-miller-noise');
    return saved !== null ? JSON.parse(saved) : true;
  });

  // Theme Logic Effect
  useEffect(() => {
    const root = document.documentElement;
    
    const applyTheme = () => {
      const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const shouldBeDark = theme === 'DARK' || (theme === 'SYSTEM' && isSystemDark);
      
      if (shouldBeDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    };

    applyTheme();
    localStorage.setItem('coard-miller-theme', theme);

    if (theme === 'SYSTEM') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addEventListener('change', applyTheme);
      return () => mediaQuery.removeEventListener('change', applyTheme);
    }
  }, [theme]);

  // Noise Persistence Effect
  useEffect(() => {
    localStorage.setItem('coard-miller-noise', JSON.stringify(noiseEnabled));
  }, [noiseEnabled]);

  // Animation on route change
  useEffect(() => {
    if (loading) return;
    setAnimationClass('animate-in');
    const timer = setTimeout(() => {
      setAnimationClass('');
    }, 800);
    return () => clearTimeout(timer);
  }, [location.pathname, loading]);

  const handleBack = () => {
    navigate('/');
  };

  const handlePageChange = (page: string) => {
    switch(page) {
      case 'HOME':
        navigate('/');
        break;
      case 'ABOUT':
        navigate('/about');
        break;
      case 'READING':
        navigate('/reading');
        break;
      case 'EXPERIMENTS':
        navigate('/experiments');
        break;
      case 'PLAYGROUND':
        navigate('/playground');
        break;
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212] text-black dark:text-gray-200 selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black font-sans antialiased transition-colors duration-500 relative">
      <WeatherFavicon />
      {noiseEnabled && <Noise />}
      <ScrollToTop />
      
      {/* Preloader */}
      {loading && (
        <Preloader onComplete={() => setLoading(false)} />
      )}

      {/* Main Content - Only render when loading is complete */}
      {!loading && (
        <>
          {!hideHeader && (
            <Header 
              setPage={handlePageChange} 
              theme={theme}
              setTheme={setTheme}
              noiseEnabled={noiseEnabled}
              setNoiseEnabled={setNoiseEnabled}
            />
          )}

          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={
                <HomePage
                  projects={projects}
                  viewMode={viewMode}
                  setViewMode={setViewMode}
                  animationClass={animationClass}
                />
              } />
              <Route path="/work/:slug" element={
                <ProjectPage
                  projects={projects}
                  onBack={handleBack}
                  animationClass={animationClass}
                />
              } />
              <Route path="/about" element={<AboutPage animationClass={animationClass} />} />
              <Route path="/reading" element={<ReadingPage animationClass={animationClass} />} />
              <Route path="/experiments" element={<ExperimentsIndex animationClass={animationClass} />} />
              <Route path="/experiments/:slug" element={<ExperimentView animationClass={animationClass} />} />
              <Route path="/playground" element={<Navigate to="/experiments" replace />} />
              <Route path="/style" element={<StyleGallery animationClass={animationClass} />} />
            </Routes>
          </Suspense>
        </>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
