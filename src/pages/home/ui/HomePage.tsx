import { Header } from '../../../widgets/header'
import { Hero } from '../../../widgets/hero'
import { ExperienceSection } from '../../../widgets/experience-section'
import { ProjectsSection } from '../../../widgets/projects-section'
import { SkillsSection } from '../../../widgets/skills-section'
import { EducationSection } from '../../../widgets/education-section'
import { Footer } from '../../../widgets/footer'

export function HomePage() {
  return (
    <div className="page">
      <Header />
      <Hero />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
      <Footer />
    </div>
  )
}
