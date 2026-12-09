import './AboutPage.css'

const strengths = [
  { number: '01', title: 'Diseño con intención', detail: 'Interfaces limpias, útiles y pensadas hasta el último detalle.' },
  { number: '02', title: 'Código cuidado', detail: 'Experiencias rápidas, accesibles y que funcionan en cualquier pantalla.' },
  { number: '03', title: 'Curiosidad constante', detail: 'Aprender, probar y encontrar una mejor forma de resolver cada reto.' },
]

function AboutPage() {
  return (
    <section className="about-section section-pad" id="about" aria-labelledby="about-title">
      <div className="page-width">
        <div className="about-heading">
          <div>
            <p className="section-kicker"><span>1</span> Carta de Presentación</p>
            <h2 className="section-title" id="about-title">Detrás de cada pantalla<br />hay una idea <em>que importa.</em></h2>
          </div>
          <p className="about-lead">
            Hola, me presento, soy Carlos Rodríguez Blanco, desarrollador web de DAW en formación. Actualmente me encuentro 
            cursando el segundo año del ciclo superior de DAW en el centro llanado, Academia Nuria de Gava,
            personalmente soy un gran admirador del mundo de la Informatica y disfruto aprendiendo mas sobre ella aunque al 
            principio sea complicada de entender, las nuevas tecnologias son lo que mas curiosidad me generan,
            estoy dispuesto a adaptarme a las metodologias de trabajo que utilizen las empresas para poder empezar con
            mi formacion en el sector tecnologico, también estoy dispuesto a trabajar con un equipo o de forma individual.
            
          </p>
        </div>
        <div className="about-bottom">
          <div className="about-note">
            <span className="note-mark" aria-hidden="true">“</span>
            <p>Lo simple no es fácil. Es el resultado de cuidar cada decisión y conocer bien sus bases.</p>
            <span className="note-caption">MI FORMA DE TRABAJAR</span>
          </div>
          <div className="strength-list">
            {strengths.map((strength) => (
              <article className="strength-item" key={strength.number}>
                <span className="strength-number">{strength.number}</span>
                <div>
                  <h3>{strength.title}</h3>
                  <p>{strength.detail}</p>
                </div>
                <span className="strength-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutPage
