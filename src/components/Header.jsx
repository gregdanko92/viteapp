import { useState } from 'react'
import { Link } from 'react-router-dom'
import { bookingLink } from '../content'

const navItems = [
  { href: '/#services', label: 'Services' },
  { href: '/#process', label: 'Process' },
  { href: '/#about', label: 'About' },
  { href: '/#experience', label: 'Experience' },
]

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className='site-header'>
      <div className='container header-inner'>
        {/* Easter egg: the second "g" links to the secret page */}
        <div className='wordmark' onClick={() => setOpen(false)}>
          <Link to='/'>Gre</Link><Link className='secret-link' to='/secret'>g</Link><Link to='/'>&nbsp;Danko</Link>
        </div>

        <button
          className='menu-toggle'
          aria-expanded={open}
          aria-controls='site-nav'
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav id='site-nav' className={open ? 'nav open' : 'nav'}>
          {navItems.map(item => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
          <a className='btn btn-small' href={bookingLink} target='_blank' rel='noopener noreferrer'>Book a call</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
