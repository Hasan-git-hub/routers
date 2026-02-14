const ContactPage = () => {
  return (
    <section className='page-content'>
      <h2>Contact</h2>
      <p>
        Use any of the options below to start a new project discussion. Share a short brief, and we will suggest the
        best format and timeline for your launch.
      </p>

      <article className='media-card media-card-reverse'>
        <img
          className='section-image'
          src='/images/contact-support.svg'
          alt='Support and contact illustration with message and location icons'
          loading='lazy'
        />
        <div className='media-content'>
          <h3>Start With a Short Brief</h3>
          <p>
            Include your business type, target audience, and main objective. We will respond with recommended page
            structure, timeline estimate, and next implementation steps.
          </p>
          <ul className='details-list'>
            <li>Website type: service, portfolio, ecommerce, or product.</li>
            <li>Main objective: leads, sales, appointments, or credibility.</li>
            <li>Preferred launch period and content readiness status.</li>
            <li>Any existing brand assets or current website links.</li>
          </ul>
        </div>
      </article>

      <div className='split-grid'>
        <article className='info-card'>
          <h3>General Inquiries</h3>
          <ul className='contact-list'>
            <li>Email: google@gmail.com</li>
            <li>Phone: +998 90 000 00 00</li>
            <li>Location: Tashkent, Uzbekistan</li>
          </ul>
        </article>
        <article className='info-card'>
          <h3>Working Hours</h3>
          <ul className='contact-list'>
            <li>Monday to Friday: 09:00 - 18:00</li>
            <li>Saturday: 10:00 - 14:00</li>
            <li>Sunday: Closed</li>
          </ul>
        </article>
        <article className='info-card'>
          <h3>Sales and Partnerships</h3>
          <ul className='contact-list'>
            <li>Email: google@gmail.com</li>
            <li>Phone: +998 90 000 00 00</li>
            <li>Response window: within 24 business hours</li>
          </ul>
        </article>
        <article className='info-card'>
          <h3>Office Details</h3>
          <ul className='contact-list'>
            <li>Timezone: GMT+5</li>
            <li>In-person meetings: by appointment only</li>
            <li>Remote calls: Zoom and Google Meet</li>
          </ul>
        </article>
      </div>

      <div className='section-block'>
        <h3>Project Request Checklist</h3>
        <ul className='details-list'>
          <li>Your business type and target audience.</li>
          <li>Main website goal, such as leads, sales, or branding.</li>
          <li>Pages you need first, and features for future phases.</li>
          <li>Expected launch timeline and budget range.</li>
        </ul>
      </div>
      <div className='section-block'>
        <h3>Response Time</h3>
        <p>
          We usually respond to new requests within one business day. For urgent updates, include "Priority" in the
          subject line.
        </p>
      </div>

      <div className='section-block'>
        <h3>Quick Contact Links</h3>
        <ul className='details-list'>
          <li>
            Email us directly: <a href='mailto:hello@routstudio.uz'>google@gmail.com</a>
          </li>
          <li>
            Call now: <a href='tel:+998900000000'>+998 90 000 00 00</a>
          </li>
          <li>
            Partnership requests: <a href='mailto:partnerships@routstudio.uz'>google@gmail.com</a>
          </li>
        </ul>
      </div>
    </section>
  )
}

export default ContactPage
