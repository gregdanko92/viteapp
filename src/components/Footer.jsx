import { contact } from '../content'

function Footer() {
  return (
    <footer className='site-footer'>
      <div className='container footer-inner'>
        <span>© {new Date().getFullYear()} Greg Danko · Los Angeles, CA</span>
        <div className='footer-links'>
          <a href={`mailto:${contact.email}`}>Email</a>
          <a href={contact.linkedin} target='_blank' rel='noopener noreferrer'>LinkedIn</a>
          <a href={contact.github} target='_blank' rel='noopener noreferrer'>GitHub</a>
          <a href={contact.resume} target='_blank' rel='noopener noreferrer'>Resume</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
