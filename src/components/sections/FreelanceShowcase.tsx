import { useEffect, useRef } from 'react'
import { ArrowUpRight, Code2, Database, Gauge, Globe2, Layers3, Mail, Server, Smartphone } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './FreelanceShowcase.css'

gsap.registerPlugin(ScrollTrigger)

const services = [
  { icon: Globe2, title: 'Responsive websites', detail: 'Clean, accessible interfaces that adapt to desktop, tablet and mobile screens.' },
  { icon: Layers3, title: 'Full-stack applications', detail: 'Frontend, backend and database integration designed around the actual workflow.' },
  { icon: Server, title: 'Backend & REST APIs', detail: 'API routes, validation, authentication flows and integrations.' },
  { icon: Database, title: 'Database integration', detail: 'Structured data models and SQL or MongoDB-backed application features.' },
  { icon: Smartphone, title: 'Dashboards & tools', detail: 'Admin panels, management dashboards and practical internal tools.' },
  { icon: Gauge, title: 'Improvements & deployment', detail: 'Bug fixes, interface refinement, performance checks and deployment configuration.' },
]

const packages = [
  { tier: 'STARTER', title: 'Focused build', description: 'A clear, limited-scope page or improvement.', points: ['One defined deliverable', 'Responsive implementation', 'Basic functionality', 'Agreed revision scope'] },
  { tier: 'STANDARD', title: 'Multi-page build', description: 'A larger frontend experience with connected pages.', points: ['Multiple pages or sections', 'Reusable UI components', 'API integration when scoped', 'Responsive testing'] },
  { tier: 'PREMIUM', title: 'Full-stack solution', description: 'A custom application planned around your workflow.', points: ['Frontend and backend scope', 'Database integration', 'Core application workflows', 'Deployment guidance'] },
]

export default function FreelanceShowcase() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const context = gsap.context(() => {
      gsap.fromTo('.freelance-heading > *',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: '.freelance-heading', start: 'top 82%' } }
      )
      gsap.fromTo('.service-tile',
        { y: 34, opacity: 0, rotateX: 7 },
        { y: 0, opacity: 1, rotateX: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: '.service-grid', start: 'top 82%' } }
      )
      gsap.fromTo('.package-card',
        { y: 38, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: '.package-grid', start: 'top 82%' } }
      )
    }, section)

    return () => context.revert()
  }, [])

  return (
    <section className="freelance-section" id="freelance-services" ref={sectionRef}>
      <div className="freelance-inner">
        <div className="freelance-heading">
          <span className="freelance-eyebrow"><i /> AVAILABLE FOR SELECT PROJECTS</span>
          <p className="freelance-index">12 / FREELANCE SERVICES</p>
          <h2>From first idea<br />to <span>working software.</span></h2>
          <p className="freelance-lead">I can help turn a defined requirement into a responsive website, a connected full-stack application or a practical custom tool. Every project starts with a clear scope.</p>
          <a className="freelance-primary" href="mailto:shaikmahammadhussain9121@gmail.com?subject=Project%20enquiry">
            Discuss a project <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="freelance-orbit" aria-hidden="true">
          <div className="freelance-orbit-ring ring-one" />
          <div className="freelance-orbit-ring ring-two" />
          <div className="freelance-orbit-core"><Code2 size={42} /><span>BUILD / SHIP / IMPROVE</span></div>
          <span className="orbit-label orbit-label-one">FRONTEND</span>
          <span className="orbit-label orbit-label-two">BACKEND</span>
          <span className="orbit-label orbit-label-three">DATABASE</span>
        </div>

        <div className="freelance-subheading">
          <span className="freelance-index">01 / WHAT I CAN BUILD</span>
          <h3>Practical engineering. <span>Clear deliverables.</span></h3>
        </div>
        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <article className="service-tile" key={service.title}>
                <div className="service-tile-top"><span>0{index + 1}</span><Icon size={20} /></div>
                <h4>{service.title}</h4>
                <p>{service.detail}</p>
              </article>
            )
          })}
        </div>

        <div className="freelance-subheading package-heading">
          <span className="freelance-index">02 / PROJECT OPTIONS</span>
          <h3>Choose a starting point.<br /><span>Then define the scope.</span></h3>
          <p>These are service tiers, not fixed quotes. Final pricing and delivery depend on requirements, complexity and the agreed scope.</p>
        </div>
        <div className="package-grid">
          {packages.map((item, index) => (
            <article className={index === 1 ? 'package-card package-featured' : 'package-card'} key={item.tier}>
              <span className="package-tier">{item.tier}</span>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
              <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
              <a href={'mailto:shaikmahammadhussain9121@gmail.com?subject=' + encodeURIComponent(item.title + ' enquiry')}>
                Discuss this scope <ArrowUpRight size={14} />
              </a>
            </article>
          ))}
        </div>

        <div className="freelance-bottom">
          <div><span className="freelance-index">HAVE A SPECIFIC REQUIREMENT?</span><h3>Let's define what needs to be built.</h3><p>Share the goal, expected features and any reference material. I'll review the scope before committing to a delivery plan.</p></div>
          <a className="freelance-secondary" href="mailto:shaikmahammadhussain9121@gmail.com?subject=New%20project%20brief"><Mail size={16} /> Send a project brief</a>
        </div>
      </div>
    </section>
  )
}
