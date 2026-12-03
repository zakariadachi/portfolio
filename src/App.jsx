import { useTheme } from './hooks/useTheme'
import { MainLayout } from './layouts/MainLayout'
import { HeroSection } from './sections/HeroSection'
import { AboutSection } from './sections/AboutSection'
import { SkillsSection } from './sections/SkillsSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { ExperienceSection } from './sections/ExperienceSection'
import { ContactSection } from './sections/ContactSection'

export default function App() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <MainLayout isDark={isDark} toggleTheme={toggleTheme}>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </MainLayout>
  )
}
