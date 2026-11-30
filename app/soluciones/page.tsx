import type { Metadata } from "next";
import styles from "./agency.module.css";

export const metadata: Metadata = {
  title: "Estrategia, comunicación y tecnología | Soluciones integrales",
  description: "Integramos estrategia, comunicación, desarrollo digital y automatización para ayudar a negocios a crecer y operar mejor.",
  alternates: { canonical: "/soluciones" },
  openGraph: {
    title: "Estrategia × Comunicación × Tecnología",
    description: "Soluciones digitales integrales para negocios que quieren avanzar.",
    type: "website",
    locale: "es_AR",
  },
};

const projects = [
  "Full Medios", "TAMMS", "MILPOS", "Strong Fitness", "Brush Fest", "Movia",
  "Escuela de Música de Zárate", "Canal 13", "ISCmga", "EdClub", "BuildVision",
  "OMN", "Social Wave", "FlowOps",
];

const services = [
  { number: "01", title: "Estrategia y comunicación", description: "Construimos una dirección clara para tu marca, tus contenidos y tu comunicación comercial.", tags: ["Posicionamiento", "Identidad", "Contenido", "Campañas"] },
  { number: "02", title: "Presencia digital", description: "Diseñamos y desarrollamos sitios, landing pages y experiencias digitales preparadas para crecer.", tags: ["Webs", "Landing pages", "Catálogos", "Experiencias"] },
  { number: "03", title: "Sistemas y gestión", description: "Creamos herramientas que conectan información, clientes, equipos y operaciones.", tags: ["CRM", "Paneles", "Sistemas a medida", "Integraciones"] },
  { number: "04", title: "Automatización", description: "Conectamos plataformas y reducimos tareas repetitivas mediante flujos, APIs y automatizaciones.", tags: ["APIs", "Workflows", "Seguimiento", "Procesos"] },
];

const faqs = [
  ["¿Con qué tipo de negocios trabajan?", "Trabajamos con emprendimientos, profesionales, comercios y empresas que buscan mejorar su comunicación, su presencia digital o sus procesos."],
  ["¿Puedo contratar un solo servicio?", "Sí. Podés comenzar con una necesidad puntual o integrar varias áreas en un mismo proyecto."],
  ["¿Cómo comienza un proyecto?", "Primero conversamos para entender el contexto y los objetivos. Después definimos alcance, etapas, entregables, tiempos y presupuesto."],
  ["¿Cuánto cuesta una solución digital?", "Cada propuesta se calcula según alcance, complejidad, integraciones y tiempos. No usamos precios genéricos que no contemplen las necesidades reales."],
  ["¿Desarrollan sistemas personalizados?", "Sí. Diseñamos y desarrollamos aplicaciones, herramientas internas, paneles y sistemas adaptados a cada operación."],
  ["¿Pueden automatizar herramientas que ya utilizo?", "Evaluamos las plataformas y sus posibilidades de integración para conectar procesos y reducir trabajo manual."],
  ["¿Trabajan con clientes del exterior?", "Sí. Podemos coordinar proyectos de manera remota con clientes de Argentina y otros países."],
  ["¿Ofrecen mantenimiento y evolución?", "Podemos acordar soporte, mantenimiento y mejoras continuas después de la implementación."],
];

export default function SolucionesPage() {
  return (
    <main className={styles.site}>
      <header className={styles.nav}>
        <a className={styles.brand} href="#inicio"><span>ESTUDIO</span><b> / DIGITAL</b></a>
        <nav aria-label="Navegación principal">
          <a href="#servicios">Servicios</a><a href="#experiencia">Experiencia</a><a href="#proceso">Proceso</a><a href="#faq">FAQ</a>
        </nav>
        <a className={styles.navCta} href="#contacto">Hablemos <span>↗</span></a>
      </header>

      <section className={styles.hero} id="inicio">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><i /> ESTRATEGIA · COMUNICACIÓN · TECNOLOGÍA</p>
          <h1>Ideas con dirección.<br/><em>Soluciones que avanzan.</em></h1>
          <p className={styles.lead}>Integramos pensamiento estratégico, comunicación y desarrollo tecnológico para ayudar a los negocios a crecer, organizarse y evolucionar.</p>
          <div className={styles.actions}><a className={styles.primary} href="#contacto">Contanos tu proyecto <span>↗</span></a><a className={styles.secondary} href="#servicios">Explorar soluciones ↓</a></div>
        </div>
        <div className={styles.art} aria-label="Composición abstracta tridimensional">
          <div className={styles.ring + " " + styles.ringA}/><div className={styles.ring + " " + styles.ringB}/><div className={styles.ring + " " + styles.ringC}/>
          <div className={styles.sphere}><span>THINK</span><b>×</b><span>BUILD</span></div>
          <div className={styles.floatOne}><small>01 / STRATEGY</small><strong>Visión</strong><span>Dirección y enfoque</span></div>
          <div className={styles.floatTwo}><small>02 / TECHNOLOGY</small><strong>Desarrollo</strong><span>Ideas en movimiento</span></div>
          <div className={styles.floatThree}><small>03 / EVOLUTION</small><strong>Automatización</strong><span>Procesos conectados</span></div>
        </div>
        <div className={styles.heroBottom}><span>UN EQUIPO · MÚLTIPLES DISCIPLINAS</span><span>BUENOS AIRES · REMOTO</span></div>
      </section>

      <section className={styles.intro}>
        <div className={styles.wrap + " " + styles.introGrid}>
          <p className={styles.darkEyebrow}>UNA VISIÓN INTEGRADA</p>
          <div><h2>No pensamos en piezas aisladas.<br/><em>Pensamos en todo lo que conecta.</em></h2><p>Una marca necesita comunicar. Un negocio necesita operar. Una idea necesita tecnología para tomar forma. Reunimos esas capacidades para diseñar soluciones coherentes, útiles y preparadas para evolucionar.</p></div>
        </div>
      </section>

      <section className={styles.experience} id="experiencia">
        <div className={styles.wrap + " " + styles.expHead}><div><p className={styles.eyebrow}>EXPERIENCIA DEL EQUIPO</p><h2>Perspectiva construida<br/><em>en distintos proyectos.</em></h2></div><p>Una selección de proyectos y organizaciones vinculados a experiencias profesionales previas.</p></div>
        <div className={styles.marquee}><div className={styles.marqueeTrack}>{[...projects, ...projects].map((name, i) => <span key={name + i}>{name}<b>✳</b></span>)}</div></div>
        <p className={styles.wrap + " " + styles.disclaimer}>Referencias de experiencia previa individual y colaborativa. No implican que estas organizaciones sean clientes de esta nueva empresa. Los nombres se presentan como texto hasta disponer de los archivos oficiales de cada logotipo.</p>
      </section>

      <section className={styles.services} id="servicios">
        <div className={styles.wrap}><div className={styles.sectionHead}><div><p className={styles.darkEyebrow}>QUÉ HACEMOS</p><h2>Capacidades que trabajan<br/><em>en conjunto.</em></h2></div><p>Desde la primera decisión hasta la implementación, conectamos estrategia y ejecución.</p></div>
          <div className={styles.cards}>{services.map(s => <article className={styles.card} key={s.number}><div className={styles.cardTop}><span>{s.number} / 04</span><span>↗</span></div><h3>{s.title}</h3><p>{s.description}</p><div className={styles.tags}>{s.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}</div>
        </div>
      </section>

      <section className={styles.process} id="proceso">
        <div className={styles.wrap + " " + styles.processGrid}><div><p className={styles.eyebrow}>CÓMO TRABAJAMOS</p><h2>Un proceso claro.<br/><em>Decisiones con dirección.</em></h2><p>Trabajamos con etapas, objetivos compartidos y entregables definidos. La solución se adapta a la escala y al momento de cada negocio.</p></div>
          <div className={styles.steps}>{[["01","Escuchamos","Entendemos el negocio, el contexto y los objetivos."],["02","Definimos","Priorizamos oportunidades, alcance y entregables."],["03","Construimos","Diseñamos, desarrollamos e implementamos."],["04","Evolucionamos","Acompañamos y mejoramos según las necesidades."]].map(([n,t,d]) => <div key={n}><b>{n}</b><span><strong>{t}</strong><small>{d}</small></span></div>)}</div>
        </div>
      </section>

      <section className={styles.faq} id="faq"><div className={styles.wrap + " " + styles.faqGrid}><div><p className={styles.darkEyebrow}>PREGUNTAS FRECUENTES</p><h2>Antes de empezar,<br/><em>aclaramos lo importante.</em></h2><p>Si tu consulta no aparece acá, escribinos y la conversamos.</p><a href="#contacto">Hacer una consulta ↗</a></div><div className={styles.faqList}>{faqs.map(([q,a]) => <details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></div></section>

      <section className={styles.contact} id="contacto"><div className={styles.wrap + " " + styles.contactBox}><div><p className={styles.eyebrow}>EL PRÓXIMO PASO EMPIEZA ACÁ</p><h2>¿Qué te gustaría<br/><em>hacer posible?</em></h2><p>Contanos qué necesitás. Vamos a encontrar una manera concreta de llevarlo adelante.</p></div><a className={styles.primary} href="mailto:fabianarielcordobes@gmail.com?subject=Consulta%20por%20soluci%C3%B3n%20digital">Iniciar conversación ↗</a><div className={styles.glow}/></div></section>
      <footer className={styles.footer}><div className={styles.wrap}><a className={styles.brand} href="#inicio"><span>ESTUDIO</span><b> / DIGITAL</b></a><span>ESTRATEGIA × COMUNICACIÓN × TECNOLOGÍA</span><span>© {new Date().getFullYear()}</span></div></footer>
    </main>
  );
}
