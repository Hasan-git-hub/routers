const AboutPage = () => {
  return (
    <section className='page-content'>
      <h2>About</h2>
      <p>
        We design and build focused websites for startups and small teams that need a strong online presence quickly
        and want a brand experience that feels professional from day one.
      </p>
      <p>
        This structure is intentionally flexible, so it can grow into a service site, portfolio, or product landing
        page without rebuilding the core layout.
      </p>

      <article className='media-card'>
        <img
          className='section-image'
          src='/images/about-work.svg'
          alt='Team members planning a website strategy session'
          loading='lazy'
        />
        <div className='media-content'>
          <h3>What Makes Our Process Different</h3>
          <p>
            We begin with business goals, then map content priorities before writing any component. This keeps every
            section aligned with the final outcome, not just visual style.
          </p>
          <ul className='details-list'>
            <li>Clear content hierarchy for first-time visitors.</li>
            <li>Reusable components for faster future updates.</li>
            <li>Conversion-focused structure for leads and inquiries.</li>
            <li>Mobile-first layout checks before launch.</li>
          </ul>
        </div>
      </article>

      <div className='split-grid'>
        <article className='info-card'>
          <h3>Our Mission</h3>
          <p>
            Help businesses launch clear and trustworthy websites that communicate value in the first few seconds.
          </p>
        </article>
        <article className='info-card'>
          <h3>Our Approach</h3>
          <p>
            We start from content strategy, then move into components and styling that support conversion goals.
          </p>
        </article>
        <article className='info-card'>
          <h3>Our Values</h3>
          <p>
            Clarity, speed, and reliability guide every project. We prefer practical solutions that are easy to
            maintain and easy to scale.
          </p>
        </article>
        <article className='info-card'>
          <h3>Typical Outcomes</h3>
          <p>
            Better engagement, lower bounce rates, and clearer user journeys that help visitors take the next step
            faster.
          </p>
        </article>
      </div>

      <div className='stats-grid'>
        <article className='stat-card'>
          <p className='stat-number'>120+</p>
          <p>Delivered landing pages and business websites.</p>
        </article>
        <article className='stat-card'>
          <p className='stat-number'>48h</p>
          <p>Average first prototype delivery for small projects.</p>
        </article>
        <article className='stat-card'>
          <p className='stat-number'>95%</p>
          <p>Clients continue with phase two improvements.</p>
        </article>
      </div>

      <div className='section-block'>
        <h3>How We Work From Start to Launch</h3>
        <ol className='details-list'>
          <li>Discovery phase: understanding your brand, users, and measurable outcomes.</li>
          <li>Architecture phase: setting page hierarchy and content priorities.</li>
          <li>Design and build: implementing reusable components and visual consistency.</li>
          <li>Quality checks: responsiveness, readability, and performance verification.</li>
          <li>Launch and refine: improving copy and layout using real visitor behavior.</li>
        </ol>
      </div>
    </section>
  )
}

export default AboutPage
