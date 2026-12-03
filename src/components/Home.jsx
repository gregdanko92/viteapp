import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { contact, bookingLink, services, process, experience, education } from '../content'

function Home() {
  const { hash } = useLocation()

  // Scroll to the section named in the URL hash (also used by redirects from old routes)
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <main>
      <section className='hero'>
        <div className='container'>
          <p className='eyebrow'>Custom AI agents for small businesses</p>
          <h1 className='hero-title'>
            Hand off the busywork.<br />
            <em>Keep the business.</em>
          </h1>
          <p className='lede'>
            I build AI agents that answer leads, book appointments, handle routine customer questions
            and keep your back office tidy, plugged into the tools you already use. You get your
            hours back without hiring another person.
          </p>
          <div className='hero-actions'>
            <a className='btn' href={bookingLink} target='_blank' rel='noopener noreferrer'>Book a free consult</a>
            <a className='btn btn-ghost' href='#services'>See what agents can do</a>
          </div>
        </div>
      </section>

      <section id='services' className='section'>
        <div className='container'>
          <p className='eyebrow'>Services</p>
          <h2 className='section-title'>Agents built around how you actually work</h2>
          <div className='card-grid'>
            {services.map(service => (
              <article key={service.title} className='card'>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </article>
            ))}
          </div>
          <p className='note'>
            Have something else in mind? If it’s repetitive and lives in email, text, a spreadsheet or a web app,
            there’s a good chance an agent can take it on.
          </p>
        </div>
      </section>

      <section id='process' className='section section-alt'>
        <div className='container'>
          <p className='eyebrow'>Process</p>
          <h2 className='section-title'>From first call to a working agent</h2>
          <ol className='steps'>
            {process.map((step, i) => (
              <li key={step.title} className='step'>
                <span className='step-number'>{String(i + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id='about' className='section'>
        <div className='container about'>
          <div>
            <p className='eyebrow'>About</p>
            <h2 className='section-title'>Hi, I’m Greg</h2>
          </div>
          <div className='about-body'>
            <p>
              I’m a full stack engineer based in Los Angeles. I started writing code in a drug discovery lab,
              automating the data processing that ate up scientists’ afternoons. As a software engineer in digital health, I led the build of an
              SMS service that let patients confirm and reschedule appointments by text, which is the same kind of
              work I now do with AI agents. Since 2025 I’ve been a software engineer at Miro on the Miro Insights
              and Miro Build teams, both AI-forward products.
            </p>
            <p>
              When you work with me, you work directly with the engineer building your agent. No account managers,
              no handoffs. I learn how your business runs, build something that fits it, and stick around to make
              sure it keeps working.
            </p>
          </div>
        </div>
      </section>

      <section id='experience' className='section section-alt'>
        <div className='container'>
          <div className='section-head'>
            <div>
              <p className='eyebrow'>Experience</p>
              <h2 className='section-title'>Where I’ve worked</h2>
            </div>
            <a className='btn btn-ghost' href={contact.resume} target='_blank' rel='noopener noreferrer'>
              Download resume (PDF)
            </a>
          </div>

          <ol className='timeline'>
            {experience.map(job => (
              <li key={job.org + job.role} className='job'>
                <div className='job-meta'>
                  {job.dates && <span className='job-dates'>{job.dates}</span>}
                  {job.place && <span className='job-place'>{job.place}</span>}
                </div>
                <div className='job-body'>
                  <h3>{job.role}</h3>
                  <p className='job-org'>{job.org}</p>
                  <ul>
                    {job.points.map(point => <li key={point}>{point}</li>)}
                  </ul>
                  {job.skills.length > 0 && (
                    <ul className='tags' aria-label='Skills'>
                      {job.skills.map(skill => <li key={skill}>{skill}</li>)}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <h3 className='subsection-title'>Education</h3>
          <ul className='education'>
            {education.map(item => (
              <li key={item.school}>
                <span><strong>{item.school}</strong> · {item.degree}</span>
                <span className='job-dates'>{item.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id='contact' className='section cta'>
        <div className='container narrow'>
          <h2 className='section-title'>Let’s find the work you shouldn’t be doing</h2>
          <p className='lede'>
            Grab a free 30-minute call and tell me what eats up your week. We’ll figure out whether an agent can
            take it off your plate.
          </p>
          <div className='hero-actions'>
            <a className='btn' href={bookingLink} target='_blank' rel='noopener noreferrer'>Book a 30-minute call</a>
            <a className='btn btn-ghost' href={`mailto:${contact.email}`}>Email me instead</a>
          </div>
          <p className='note'>{contact.email}</p>
        </div>
      </section>
    </main>
  )
}

export default Home
