import { ThemeProvider } from 'next-themes';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsSection } from './components/StatsSection';
import { ProjectOverview } from './components/ProjectOverview';
import { DashboardSection } from './components/DashboardSection';
import { PredictionModule } from './components/PredictionModule';
import { InsightsSection } from './components/InsightsSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { FloatingActionButton } from './components/FloatingActionButton';
import { PageLoader } from './components/PageLoader';

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <PageLoader />
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>
          <Hero />
          <StatsSection />
          <ProjectOverview />
          <DashboardSection />
          <PredictionModule />
          <InsightsSection />
          <AboutSection />
        </main>
        <Footer />
        <FloatingActionButton />
      </div>
    </ThemeProvider>
  );
}