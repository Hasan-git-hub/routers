const HomePage = () => {
  return (
    <section className='page-content'>
      <h2>Home</h2>
      <p>
        This page introduces your main offer and gives visitors a fast overview of what your product or service does.
      </p>
      <p>
        The layout below is intentionally longer, so you can present value, trust points, and next steps without
        keeping everything in one short block.
      </p>
      <div className='feature-grid'>
        <article className='feature-card'>
          <h3>Fast Setup</h3>
          <p>Built with Vite and React for a quick development cycle and smooth user experience.</p>
        </article>
        <article className='feature-card'>
          <h3>Simple Routing</h3>
          <p>Navigation across Home, About, and Contact is already connected with React Router.</p>
        </article>
        <article className='feature-card'>
          <h3>Responsive Design</h3>
          <p>The interface adapts cleanly for desktop, tablet, and mobile devices.</p>
        </article>
        <article className='feature-card'>
          <h3>Readable Content</h3>
          <p>Structured spacing and stronger typography make longer text easier to scan.</p>
        </article>
        <article className='feature-card'>
          <h3>Expandable Sections</h3>
          <p>You can add pricing, testimonials, FAQ, and blog snippets without redesigning the page.</p>
        </article>
        <article className='feature-card'>
          <h3>Clean Components</h3>
          <p>Each section is separated into reusable blocks, so future edits stay straightforward.</p>
        </article>
      </div>
      <div className='section-block'>
        <h3>What You Can Add Next</h3>
        <ul className='details-list'>
          <li>Hero call-to-action with a button that leads to the contact page.</li>
          <li>Customer testimonials with logos and short success quotes.</li>
          <li>Pricing cards for starter, growth, and enterprise plans.</li>
          <li>A final conversion section encouraging users to request a demo.</li>
        </ul>
      </div>
    </section>
  )
}

export default HomePage
