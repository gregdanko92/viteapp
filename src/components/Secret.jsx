import { Link } from 'react-router-dom'

function Secret() {
  return (
    <main className='section'>
      <div className='container narrow'>
        <p className='eyebrow'>You found it</p>
        <h1 className='section-title'>Secret page</h1>
        <p className='lede'>
          Welcome to the secret page. I’m still figuring out what to do with this thing, but if you
          clicked a single letter in my name to get here, you’re exactly the kind of detail-oriented
          person I’d like to work with.
        </p>
        <Link className='btn' to='/'>Back to the main site</Link>
      </div>
    </main>
  )
}

export default Secret
