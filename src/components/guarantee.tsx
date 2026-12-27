const totalDays = 21
const sprintDays = 7
const degreesPerDay = 360 / totalDays

function GuaranteeDial() {
  return (
    <svg className="dial" viewBox="0 0 400 400" fill="none" aria-hidden="true">
      {Array.from({ length: totalDays }, (_, day) => (
        <g
          key={day}
          transform={`rotate(${(day + 0.5) * degreesPerDay} 200 200)`}
        >
          <path
            className={day < sprintDays ? 'dial-sprint' : 'dial-extra'}
            style={{ '--day': day } as React.CSSProperties}
            d="M200 16v36"
          />
        </g>
      ))}
      <circle className="dial-face" cx="200" cy="200" r="118" />
      <g transform={`rotate(${sprintDays * degreesPerDay} 200 200)`}>
        <path className="dial-hand" d="M200 200V104" />
      </g>
      <circle cx="200" cy="200" r="7" fill="#fff" />
    </svg>
  )
}

export function Guarantee() {
  return (
    <section className="guarantee" aria-labelledby="guarantee-title">
      <div className="wrap guarantee-grid">
        <div>
          <h2 id="guarantee-title" className="reveal">
            At least 4 booked surveys, or we keep working free
          </h2>
          <p className="lead reveal">
            Our goal is at least 4 booked surveys in the{' '}
            <span className="key-sprint">7 days</span>. If we don’t get there,
            we run <span className="key-extra">another 14 days</span> at no
            extra management fee and no extra upfront cost.
          </p>
        </div>
        <GuaranteeDial />
        <p className="small-print reveal">
          The guarantee applies to firms with at least 100 quotes sent in the
          last 6 to 12 months, with usable phone numbers or email addresses. A
          booked survey counts when the homeowner meets the agreed criteria and
          you have confirmed it. The guarantee clock starts once we have access
          to your list.
        </p>
      </div>
    </section>
  )
}
