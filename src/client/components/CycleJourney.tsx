import { useEffect, useRef, useState } from 'react'

const CHAPTERS = [
  {
    phase: 'menstrual',
    label: 'Period',
    day: 'Period days',
    stamp: 'hello',
    title: 'Start where you are.',
    body: 'Log bleeding days, add a note if you like, and leave the rest for later. Little by little, your history becomes easier to understand.',
  },
  {
    phase: 'follicular',
    label: 'Follicular',
    day: 'After your period',
    stamp: 'fresh start',
    title: 'A new chapter begins.',
    body: 'This phase starts on the first day of your period and continues until ovulation. Your own timing may look different from a calendar example.',
  },
  {
    phase: 'ovulation',
    label: 'Ovulation',
    day: 'Around mid-cycle',
    stamp: 'in bloom',
    title: 'Your body has its own timing.',
    body: 'Ovulation is when an ovary releases an egg. Its timing can vary, so a calendar estimate is only an estimate.',
  },
  {
    phase: 'luteal',
    label: 'Luteal',
    day: 'Before your next period',
    stamp: 'slow down',
    title: 'Notice what feels like you.',
    body: 'This phase follows ovulation. Notes about sleep, mood, or how you feel can help you spot your own patterns over time.',
  },
]

export function CycleJourney() {
  const [active, setActive] = useState(0)
  const chapterRefs = useRef<Array<HTMLElement | null>>([])
  const current = CHAPTERS[active]

  useEffect(() => {
    const chapters = chapterRefs.current.filter((chapter): chapter is HTMLElement => chapter !== null)
    if (!('IntersectionObserver' in window) || chapters.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (!visible) return
        const index = chapters.indexOf(visible.target as HTMLElement)
        if (index >= 0) setActive(index)
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    )

    chapters.forEach((chapter) => observer.observe(chapter))
    return () => observer.disconnect()
  }, [])

  const goToChapter = (index: number) => {
    setActive(index)
    chapterRefs.current[index]?.scrollIntoView({
      behavior:
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        document.documentElement.getAttribute('data-motion') === 'off'
          ? 'auto'
          : 'smooth',
      block: 'center',
    })
  }

  return (
    <section className="journey-section" aria-labelledby="journey-title">
      <div className="journey-heading">
        <p className="eyebrow">A little cycle garden</p>
        <h2 id="journey-title">Every cycle has its own little story.</h2>
        <p>Scroll to wander through the chapters, or pick one and Sakhi will come along.</p>
      </div>

      <div className="journey-layout">
        <div className="journey-stage-wrap">
          <div className="journey-stage" data-phase={current.phase}>
            <span className="scene-sparkle sparkle-one" aria-hidden="true">✳</span>
            <span className="scene-sparkle sparkle-two" aria-hidden="true">✦</span>
            <span className="scene-sparkle sparkle-three" aria-hidden="true">·</span>
            <span className="scene-cloud cloud-one" aria-hidden="true" />
            <span className="scene-cloud cloud-two" aria-hidden="true" />
            <div className="scene-ground hill-back" aria-hidden="true" />
            <div className="scene-ground hill-front" aria-hidden="true" />
            <div className="cycle-orbit orbit-back" aria-hidden="true" />
            <div className="cycle-orbit orbit-front" aria-hidden="true" />
            <div className="cycle-flower" aria-hidden="true">
              <span className="flower-petal petal-one" />
              <span className="flower-petal petal-two" />
              <span className="flower-petal petal-three" />
              <span className="flower-petal petal-four" />
              <span className="flower-center">
                <svg className="flower-face" viewBox="0 0 72 40" focusable="false">
                  <circle cx="22" cy="17" r="3.2" />
                  <circle cx="50" cy="17" r="3.2" />
                  <path d="M27 25c2.5 5 15.5 5 18 0" />
                  <circle className="flower-cheek" cx="12" cy="25" r="3.5" />
                  <circle className="flower-cheek" cx="60" cy="25" r="3.5" />
                </svg>
                <span className="flower-stamp">{current.stamp}</span>
              </span>
            </div>
            <div className="sakhi-buddy" aria-hidden="true">
              <span className="sakhi-face"><i /><i /><b /></span>
              <span>Sakhi says hi!</span>
            </div>
            <div className="scene-caption" aria-hidden="true">
              <span>{current.label}</span>
              <span>chapter {active + 1} of 4</span>
            </div>
          </div>

          <div className="journey-picker" role="group" aria-label="Pick a cycle chapter">
            {CHAPTERS.map((chapter, index) => (
              <button
                key={chapter.phase}
                type="button"
                className="journey-choice"
                data-phase={chapter.phase}
                aria-pressed={active === index}
                aria-controls={`cycle-chapter-${index + 1}`}
                onClick={() => goToChapter(index)}
              >
                <span className="journey-choice-dot" aria-hidden="true" />
                {chapter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="journey-chapters">
          {CHAPTERS.map((chapter, index) => (
            <article
              key={chapter.phase}
              id={`cycle-chapter-${index + 1}`}
              ref={(element) => { chapterRefs.current[index] = element }}
              className="journey-chapter"
              aria-current={active === index ? 'step' : undefined}
            >
              <p className="journey-day">{chapter.day}</p>
              <h3>{chapter.title}</h3>
              <p>{chapter.body}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="journey-note-row">
        <p className="journey-note">Real cycles don&apos;t all follow the same script. This is a gentle overview, not a prediction.</p>
        <div className="garden-goodies" aria-hidden="true">
          <svg className="goodie-teddy" viewBox="0 0 72 72" role="presentation">
            <circle cx="17" cy="18" r="11" fill="#c98468" />
            <circle cx="55" cy="18" r="11" fill="#c98468" />
            <circle cx="17" cy="18" r="5" fill="#f0b69b" />
            <circle cx="55" cy="18" r="5" fill="#f0b69b" />
            <ellipse cx="36" cy="41" rx="25" ry="24" fill="#d79a7d" />
            <ellipse cx="36" cy="48" rx="12" ry="9" fill="#f3d1bd" />
            <circle cx="27" cy="37" r="2.6" fill="#49313a" />
            <circle cx="45" cy="37" r="2.6" fill="#49313a" />
            <ellipse cx="36" cy="44" rx="3.6" ry="2.8" fill="#754653" />
            <path d="M32 51q4 4 8 0" fill="none" stroke="#754653" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="22" cy="45" r="3.2" fill="#ee9cae" opacity=".7" />
            <circle cx="50" cy="45" r="3.2" fill="#ee9cae" opacity=".7" />
            <path d="M36 57l-3 3 3 3 3-3z" fill="#d55b88" />
          </svg>
          <span className="goodie-chocolate"><i /><i /><i /><i /></span>
          <span className="goodie-heart">♡</span>
        </div>
      </div>
    </section>
  )
}
