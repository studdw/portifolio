import { useState } from 'react'
import { LayoutGroup, motion } from 'framer-motion'
import PageTransition from '../components/PageTransition.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Projects() {
  const { content, t } = useLang()
  const { projects } = content
  const TODOS = t.projects.all
  const categorias = [TODOS, ...new Set(projects.map((p) => p.category).filter(Boolean))]
  const [filtroSel, setFiltro] = useState(TODOS)
  // se o idioma mudar, o filtro ativo deixa de existir: volta para "todos"
  const filtro = categorias.includes(filtroSel) ? filtroSel : TODOS
  const visiveis = filtro === TODOS ? projects : projects.filter((p) => p.category === filtro)

  return (
    <PageTransition>
      <section className="container-page pb-12 pt-14 md:pt-20">
        <SectionHeading
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          description={t.projects.description}
        />
      </section>

      <section className="container-page border-t border-ink-100 pt-10">
        <LayoutGroup>
          <div className="flex flex-wrap items-center gap-2">
            {categorias.map((c) => {
              const ativo = filtro === c
              const qtd = c === TODOS ? projects.length : projects.filter((p) => p.category === c).length
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFiltro(c)}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-200 ${
                    ativo ? 'text-white' : 'text-ink-700 hover:text-orange-600'
                  }`}
                >
                  {ativo && (
                    <motion.span
                      layoutId="filtro-ativo"
                      className="absolute inset-0 rounded-full bg-ink-900"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {c}
                    <span className={`ml-1.5 text-xs ${ativo ? 'text-white/60' : 'text-ink-300'}`}>{qtd}</span>
                  </span>
                </button>
              )
            })}
          </div>

          <div key={filtro} className="mt-10 grid gap-6 md:grid-cols-2">
            {visiveis.map((p, i) => (
              <ProjectCard
                key={p.slug}
                project={p}
                index={projects.indexOf(p)}
                featured={filtro === TODOS && i === 0}
              />
            ))}
          </div>
        </LayoutGroup>
      </section>
    </PageTransition>
  )
}
