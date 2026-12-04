import { useState } from 'react';
import flyer from '../assets/images/tables-turned-final-flyer.jpg';
import winnersPhoto from '../assets/images/winners.jpg';
import {
  color, eyebrow, h1, h2, h3, body, bodyLg, card, radius,
  buttonPrimary, buttonGhost, container, section, space, font,
} from '../styles/tokens';

// ──────────────────────────────────────────────────────────────────────────
// EDITABLE: everything that changes lives in this block.
// ──────────────────────────────────────────────────────────────────────────

const TICKETS_URL = 'https://posh.vip/e/tables-turned-the-final-round-road-to-mexico-city';

const FINALISTS = {
  women: ['DJ ahreeuh', 'Té', 'Yan The Don', 'DJ Luminesce', 'Anansi'],
  men: ['FIJIBOI DLo', 'DJ Saint.B', 'DJ Dynomike', 'DJ Mack 11', 'Eauxsi'],
};

const DETAILS = [
  { label: 'DATE', value: 'Saturday, December 12, 2026' },
  { label: 'TIME', value: 'Doors 2:30 PM · Competition 3–6 PM ET' },
  { label: 'PLACE', value: 'Spark House · 500 N Tryon St, Charlotte, NC' },
  { label: 'HOSTS', value: 'Meech!e × DJ K-Mil' },
];

const ROUNDS = [
  {
    tag: 'ROUND 1',
    title: 'APPLICATION + VIDEO',
    status: 'Complete',
    copy: 'DJs applied with a one-minute performance. King Iven, DJ K-Mil and DJ Meech!e reviewed every eligible entry, and 18 semifinalists advanced.',
  },
  {
    tag: 'ROUND 2',
    title: 'PUBLIC VOTE',
    status: 'Complete',
    copy: 'The community voted for one woman and one man. Public votes combined with a judges\' score set the 10 finalists: five women and five men.',
  },
  {
    tag: 'ROUND 3',
    title: 'LIVE FINALS',
    status: 'Dec 12 · Charlotte',
    copy: 'Ten DJs. One stage. Three interactive rounds in front of a live crowd. A judging panel selects one woman and one man for the 2027 Mexico City Culture Exchange.',
  },
];

const MEXICO_EXPERIENCE = [
  'Connections with local DJs and creative communities',
  'Music and nightlife experiences',
  'Cultural and culinary exploration',
  'Creative and professional content opportunities',
  'Global Lynk storytelling and visibility',
  'Continued participation in the Global Lynk alumni ecosystem',
];

const FAQS = [
  {
    q: 'Where and when are the live finals?',
    a: 'Saturday, December 12, 2026 at Spark House, 500 N Tryon St, Charlotte, NC. Doors open at 2:30 PM and the competition runs 3–6 PM Eastern.',
  },
  {
    q: 'How do I get tickets?',
    a: 'Tickets are on Posh. Use the Get tickets button on this page.',
  },
  {
    q: 'Who is competing?',
    a: 'Ten finalists: five women and five men, chosen from 18 semifinalists by public vote combined with a judges\' score.',
  },
  {
    q: 'How are the winners chosen?',
    a: 'A three-person judging panel selects one woman and one man from the ten finalists after three interactive rounds.',
  },
  {
    q: 'What do the winners receive?',
    a: 'One woman and one man will be selected to participate in the 2027 Global Lynk Culture Exchange in Mexico City. Final travel coverage, trip inclusions and itinerary details will be shared with the winners.',
  },
  {
    q: 'Who is hosting?',
    a: 'Meech!e and DJ K-Mil, our 2025 champions, who earned the trip to Mexico City last year and are returning to help find the next winners.',
  },
];

export default function CultureExchange() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div>
      {/* ─────────────────────────── HERO ─────────────────────────── */}
      <section style={{ position: 'relative', padding: `${space.xxl} 0 ${space.xl}`, overflow: 'hidden' }}>
        <div
          style={{ ...container, position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: space.xl, alignItems: 'center' }}
          className="ce-hero-grid"
        >
          <div className="ce-hero-flyer">
            <img
              src={flyer}
              alt="Tables Turned: The Final Round, Road to Mexico City. Saturday December 12, Charlotte NC."
              style={{ width: '100%', height: 'auto', borderRadius: radius.lg, boxShadow: '0 30px 80px rgba(0,0,0,0.15)' }}
            />
          </div>

          <div>
            <div style={eyebrow}><span>Global Lynk Culture Exchange 2027</span></div>
            <h1 style={{ ...h1, fontSize: 'clamp(32px, 5vw, 56px)' }}>Tables Turned: The Final Round.</h1>
            <p style={{ ...bodyLg, marginTop: space.md }}>
              Ten DJs. One stage. A champion crowned. Five women and five men compete live in Charlotte
              for the trip to Mexico City.
            </p>

            <div style={{ display: 'grid', gap: '12px', marginTop: space.md }}>
              {DETAILS.map((d) => (
                <div key={d.label}>
                  <div style={{ fontFamily: font.mono, fontSize: '11px', color: color.cyanDim }}>{d.label}</div>
                  <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '16px', color: color.white }}>{d.value}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: space.sm, marginTop: space.lg, flexWrap: 'wrap', alignItems: 'center' }}>
              <a href={TICKETS_URL} target="_blank" rel="noreferrer" style={buttonPrimary}>
                GET TICKETS →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────── FINALISTS ─────────────────────── */}
      <section style={section}>
        <div style={container}>
          <div style={eyebrow}><span>The finalists</span></div>
          <h2 style={{ ...h2, marginBottom: space.lg, maxWidth: '640px' }}>Ten DJs. One champion for each category.</h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: space.lg }} className="ce-finalists-grid">
            {[
              { title: 'WOMEN', names: FINALISTS.women },
              { title: 'MEN', names: FINALISTS.men },
            ].map((group) => (
              <div key={group.title} style={{ ...card, padding: space.lg }}>
                <div style={{ fontFamily: font.mono, fontSize: '12px', letterSpacing: '0.05em', color: color.cyanDim, marginBottom: space.sm }}>
                  {group.title}
                </div>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {group.names.map((name) => (
                    <li key={name} style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '20px', color: color.white }}>{name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────── HOW IT WORKED ─────────────────────── */}
      <section style={section}>
        <div style={container}>
          <div style={eyebrow}><span>How the competition works</span></div>
          <h2 style={{ ...h2, marginBottom: space.lg, maxWidth: '640px' }}>Three rounds. Two spots.</h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: space.lg }} className="ce-rounds-grid">
            {ROUNDS.map((r) => (
              <div key={r.tag} style={{ ...card, padding: space.lg }}>
                <div style={{ fontFamily: font.mono, fontSize: '11px', letterSpacing: '0.05em', color: color.cyanDim, marginBottom: '6px' }}>
                  {r.tag}
                </div>
                <h3 style={{ ...h3, marginBottom: '4px' }}>{r.title}</h3>
                <div style={{ fontFamily: font.mono, fontSize: '12px', color: color.mutedDim, marginBottom: space.sm }}>{r.status}</div>
                <p style={{ ...body, fontSize: '14px' }}>{r.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────── THE OPPORTUNITY ─────────────────────── */}
      <section style={section}>
        <div style={container}>
          <div style={eyebrow}><span>The prize</span></div>
          <h2 style={{ ...h2, marginBottom: space.lg, maxWidth: '640px' }}>What are they competing for?</h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: space.xl, alignItems: 'start' }} className="ce-opportunity-grid">
            <div>
              <p style={{ ...bodyLg, marginBottom: space.sm }}>
                Two DJs, one woman and one man, will join Global Lynk for the 2027 Culture Exchange in Mexico City.
              </p>
              <p style={{ ...body, marginBottom: space.md }}>
                The experience centers music, cultural exploration, creative community, food and
                international relationship-building. Winners also receive continued visibility through
                Global Lynk and join the Culture Exchange alumni community.
              </p>
              <ul style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '520px' }}>
                {MEXICO_EXPERIENCE.map((item) => (
                  <li key={item} style={{ ...body, fontSize: '15px' }}>{item}</li>
                ))}
              </ul>
            </div>

            <img
              src={winnersPhoto}
              alt="Global Lynk Culture Exchange winners in Mexico City"
              style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: radius.lg }}
            />
          </div>
        </div>
      </section>

      {/* ─────────────────────── FAQ ─────────────────────── */}
      <section style={section}>
        <div style={{ ...container, maxWidth: '760px' }}>
          <div style={eyebrow}><span>FAQ</span></div>
          <h2 style={{ ...h2, marginBottom: space.lg }}>Frequently asked questions.</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {FAQS.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={item.q} style={{ ...card, overflow: 'hidden' }}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      background: 'none',
                      border: 'none',
                      padding: space.md,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontSize: '15px',
                      color: color.white,
                    }}
                  >
                    {item.q}
                    <span style={{ fontFamily: font.mono, fontSize: '16px', color: color.cyan, marginLeft: space.md, flexShrink: 0 }}>
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div style={{ padding: `0 ${space.md} ${space.md}` }}>
                      <p style={{ ...body, fontSize: '14px', margin: 0 }}>{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────── FINAL CTA ─────────────────────── */}
      <section style={{ ...section, paddingBottom: space.xxl }}>
        <div style={{ ...container, ...card, padding: space.xl, textAlign: 'center' }}>
          <h2 style={{ ...h2, fontSize: 'clamp(26px, 3.5vw, 36px)', marginBottom: space.sm, maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto' }}>
            Come support your favorite DJ.
          </h2>
          <p style={{ ...bodyLg, maxWidth: '560px', margin: `0 auto ${space.lg}` }}>
            Discover new talent and be part of the energy. Saturday, December 12 at Spark House in Charlotte.
          </p>
          <a href={TICKETS_URL} target="_blank" rel="noreferrer" style={buttonPrimary}>GET TICKETS →</a>
        </div>
      </section>

      <style>{`
        @media (max-width: 860px) {
          .ce-hero-grid { grid-template-columns: 1fr !important; }
          .ce-hero-flyer { order: -1; }
          .ce-opportunity-grid { grid-template-columns: 1fr !important; }
          .ce-rounds-grid { grid-template-columns: 1fr !important; }
          .ce-finalists-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}