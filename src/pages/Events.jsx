import GradientOrb from '../components/GradientOrb';
import { color, eyebrow, h1, body, buttonPrimary, buttonGhost, container, section, space, font, radius } from '../styles/tokens';
import tablesTurnedFinalFlyer from '../assets/images/tables-turned-final-flyer.jpg';
import workshopFlyer from '../assets/images/workshopflyer.png';
import dcDecWorkshopFlyer from '../assets/images/dc-dec15-flyer.png';

const EVENTS = [
  {
    date: 'SAT DEC 12 · 2:30 PM',
    type: 'Competition',
    title: 'Tables Turned: The Final Round — Road to Mexico City',
    copy: 'Ten DJs. One stage. A champion crowned. Five women and five men compete in three interactive rounds, hosted by Meech!e × DJ K-Mil. Spark House, 500 N Tryon St, Charlotte, NC. Doors 2:30 PM, competition 3–6 PM ET.',
    poshUrl: 'https://posh.vip/e/tables-turned-the-final-round-road-to-mexico-city',
    ctaLabel: 'Get tickets on Posh →',
    image: tablesTurnedFinalFlyer,
  },
  {
    date: 'DEC 15',
    type: 'Workshop',
    title: 'Intro to DJ Workshop — Washington, DC',
    copy: 'Learn the basics, meet working DJs, get hands-on. No experience or gear required.',
    poshUrl: 'https://posh.vip/e/global-lynk-intro-to-dj-workshop-nov-edit-dc-copy',
    image: dcDecWorkshopFlyer,
  },
  {
    date: 'MONTHLY',
    type: 'Workshop',
    title: 'Intro to DJ Workshop — Charlotte, NC',
    copy: 'Beginner-friendly, hands-on sessions in Charlotte, NC. See Posh for the next dates. No experience or gear required.',
    poshUrl: 'https://posh.vip/series/intro-to-dj-workshop',
    image: workshopFlyer,
  },
];

export default function Events() {
  return (
    <div>
      <section style={{ position: 'relative', padding: `${space.xxl} 0 ${space.lg}`, overflow: 'hidden' }}>
        <GradientOrb seed={13} size={420} style={{ position: 'absolute', top: '-120px', left: '-100px', zIndex: 0 }} />
        <div style={{ ...container, position: 'relative', zIndex: 1 }}>
          <div style={eyebrow}><span>Events</span></div>
          <h1 style={{ ...h1, fontSize: 'clamp(36px, 6vw, 64px)', maxWidth: '760px' }}>
            Workshops, dance nights, and everything else we've got going on.
          </h1>
        </div>
      </section>

      <section style={section}>
        <div style={container}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: space.lg }}>
            {EVENTS.map((ev, i) => (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '200px 1fr auto',
                  gap: space.lg,
                  alignItems: 'center',
                  padding: space.md,
                  background: color.bgRaised,
                  border: `1px solid ${color.line}`,
                  borderRadius: radius.lg,
                }}
                className="lynk-event-row"
              >
                {ev.image ? (
                  <img
                    src={ev.image}
                    alt={ev.title}
                    style={{ width: '100%', height: 'auto', display: 'block', borderRadius: radius.md }}
                  />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      aspectRatio: '3/4',
                      background: color.bgRaised2,
                      borderRadius: radius.md,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: font.mono,
                      fontSize: '10px',
                      color: color.mutedDim,
                      textAlign: 'center',
                    }}
                  >
                    Flyer
                  </div>
                )}
                <div>
                  <div style={{ fontFamily: font.mono, fontSize: '11px', letterSpacing: '0.02em', color: color.cyanDim, marginBottom: '6px' }}>
                    {ev.date} · {ev.type}
                  </div>
                  <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '22px', color: color.white, marginBottom: '6px' }}>
                    {ev.title}
                  </h3>
                  <p style={{ ...body, maxWidth: '520px' }}>{ev.copy}</p>
                </div>
                {ev.internal ? (
                  <a href={ev.poshUrl} style={ev.primary ? buttonPrimary : buttonGhost}>{ev.ctaLabel || 'Learn more'}</a>
                ) : (
                  <a href={ev.poshUrl} target="_blank" rel="noreferrer" style={buttonPrimary}>{ev.ctaLabel || 'RSVP on Posh →'}</a>
                )}
              </div>
            ))}
          </div>

          <p style={{ ...body, marginTop: space.lg, fontSize: '13px' }}>
            More events posted regularly — follow{' '}
            <a href="https://instagram.com/globallynk" target="_blank" rel="noreferrer" style={{ color: color.cyan, textDecoration: 'none' }}>
              @globallynk
            </a>{' '}
            for the latest.
          </p>
        </div>
      </section>

      <style>{`
        @media (max-width: 700px) {
          .lynk-event-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}