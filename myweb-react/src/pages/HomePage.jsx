import './HomePage.css'

function HomePage() {
  return (
    <section className="home-section page-width" id="home" aria-labelledby="home-title">
      <div className="home-copy">
        <p className="eyebrow"><span className="status-dot" /> Disponible para nuevos proyectos</p>
        <h1 id="home-title">
          Diseño y desarrollo
          <br />
          <span>experiencias digitales</span>
          <br />
          con intención<span className="accent-period">.</span>
        </h1>
        <p className="home-intro">
          Hola, soy Carlos. Me gusta convertir ideas en sitios web claros,
          cuidados y hechos para personas reales.
        </p>
        <div className="home-actions">
          <a className="button button-dark" href="#projects">
            Explorar proyectos <span aria-hidden="true">↘</span>
          </a>
          <a className="text-link" href="#about">Un poco sobre mí <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div className="home-art" aria-label="Ilustración abstracta en tonos verde y crema" role="img">
        <div className="art-orbit art-orbit-one" />
        <div className="art-orbit art-orbit-two" />
        <div className="art-sun" />
        <div className="art-slab">
          <span>IDEAS</span>
          <span>EN MOVIMIENTO</span>
        </div>
        <div className="art-caption"><span>01 — 04</span><span>CREATIVIDAD + CÓDIGO</span></div>
        <span className="art-sparkle sparkle-one" aria-hidden="true">✳</span>
        <span className="art-sparkle sparkle-two" aria-hidden="true">✳</span>
      </div>
      <a className="scroll-cue" href="#about"><span /> Desliza para descubrir</a>
    </section>
  )
}

export default HomePage
