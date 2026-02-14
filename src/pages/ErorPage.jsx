import { Link } from 'react-router-dom'

const ErorPage = () => {
  return (
    <section className='page-content error-page'>
      <p className='error-code'>404</p>
      <h2>Page Not Found</h2>
      <p>
        The page you are trying to open does not exist or may have been moved. Use one of the links below to continue
        browsing the site.
      </p>

      <div className='error-actions'>
        <Link to='/' className='nav-link error-link primary-link'>
          Back to Home
        </Link>
        <Link to='/about' className='nav-link error-link'>
          About Us
        </Link>
        <Link to='/contact' className='nav-link error-link'>
          Contact
        </Link>
      </div>

      <div className='section-block'>
        <h3>Need Help?</h3>
        <p>
          If you reached this page from a broken link, let us know through the contact page and we will fix it as soon
          as possible.
        </p>
      </div>
    </section>
  )
}

export default ErorPage
