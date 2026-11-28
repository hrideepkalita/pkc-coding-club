import './style.css'

/* ---------- mobile navigation ---------- */

const navToggle = document.querySelector('.nav-toggle')
const nav = document.getElementById('primary-nav')

const closeNav = () => {
  nav.classList.remove('is-open')
  navToggle.setAttribute('aria-expanded', 'false')
}

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open')
    navToggle.setAttribute('aria-expanded', String(open))
  })

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeNav()
  })

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeNav()
  })
}

/* ---------- scroll reveal ---------- */

const reveals = document.querySelectorAll('.reveal')

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in')
          observer.unobserve(entry.target)
        }
      })
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )

  reveals.forEach((el) => observer.observe(el))
} else {
  reveals.forEach((el) => el.classList.add('in'))
}

/* ---------- animated counters ---------- */

const counters = document.querySelectorAll('[data-count]')

const runCounter = (el) => {
  const target = Number(el.dataset.count)
  const duration = 1100
  const start = performance.now()

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    el.textContent = String(Math.round(target * eased))
    if (progress < 1) requestAnimationFrame(tick)
  }

  requestAnimationFrame(tick)
}

if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounter(entry.target)
          counterObserver.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.6 },
  )

  counters.forEach((el) => counterObserver.observe(el))
} else {
  counters.forEach((el) => {
    el.textContent = el.dataset.count
  })
}

/* ---------- active section in nav ---------- */

const navLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')]
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean)

if ('IntersectionObserver' in window && sections.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`)
        })
      })
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )

  sections.forEach((section) => spy.observe(section))
}

/* ---------- membership form ---------- */

const form = document.getElementById('join-form')
const note = document.getElementById('form-note')

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault()

    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const course = String(data.get('course') || '').trim()
    const semester = String(data.get('semester') || '').trim()
    const interests = data.getAll('interest')
    const message = String(data.get('message') || '').trim()

    if (!name || !course || !semester) {
      note.textContent = 'Please fill in your name, course and semester.'
      note.className = 'form-note err'
      return
    }

    const body = [
      `Name: ${name}`,
      `Course: ${course}`,
      `Semester: ${semester}`,
      `Interested in: ${interests.length ? interests.join(', ') : 'Not specified'}`,
      '',
      message ? `Message: ${message}` : 'No message.',
      '',
      'Sent from the PKC Coding Club website.',
    ].join('\n')

    const mailto = `mailto:principal@pubkamrupcollege.org?subject=${encodeURIComponent(
      `Club membership — ${name}`,
    )}&body=${encodeURIComponent(body)}`

    window.location.href = mailto
    note.textContent = 'Opening your email app with the details filled in…'
    note.className = 'form-note ok'
  })
}

/* ---------- footer year ---------- */

const year = document.getElementById('year')
if (year) year.textContent = String(new Date().getFullYear())
