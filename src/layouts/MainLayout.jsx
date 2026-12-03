import { Navbar } from '../components/Navbar'
import { Footer } from '../sections/Footer'

export function MainLayout({ isDark, toggleTheme, children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)] bg-dev-grid">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--accent-primary)] focus:text-white focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  )
}
