import SEO from '../components/SEO'
import './Legal.css'

interface LegalPageProps {
  title: string
  path: string
  sections: { heading: string; content: string }[]
}

export default function LegalPage({ title, path, sections }: LegalPageProps) {
  return (
    <>
      <SEO title={title} path={path} />
      <div className="legal-page">
        <div className="page-hero">
          <div className="container">
            <h1>{title}</h1>
          </div>
        </div>
        <section className="section">
          <div className="container legal-content">
            {sections.map((s) => (
              <div key={s.heading} className="legal-section">
                <h2>{s.heading}</h2>
                <p>{s.content}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
