import './ContactPage.css'

function ContactPage() {
  return (
    <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title">
      <div className="page-width contact-inner">
        <div className="contact-topline">
          <p className="section-kicker"><span>03</span> El siguiente paso</p>
          <span className="contact-availability"><span className="status-dot" /> Abierto a conversar y conocer ideas</span>
        </div>
        <h2 id="contact-title">¿Tienes mas curiosidad?<br /><em>Contactame y Hablemos</em></h2>
        <div className="contact-bottom">
          <p>Cuéntame qué tienes entre manos. Siempre hay tiempo para una buena conversación.</p>
          <a className="contact-email" href="mailto:hola@tudominio.com">
            carlosvcrb2007@gmail.com <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default ContactPage
