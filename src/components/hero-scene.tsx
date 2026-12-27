const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const bookedDays = [0, 2, 3, 5]

export function HeroScene() {
  return (
    <figure className="scene">
      <div
        className="scene-panel"
        role="img"
        aria-label="An old quote leads to a text conversation with a homeowner, then booked surveys appear in a weekly diary."
      >
        <div className="scene-thread">
          <span className="scene-line" />
          <div className="scene-quote">
            <b>Quote</b>
            <i />
            <i />
          </div>
          <div className="scene-chat">
            <p className="bubble bubble-out">
              You asked us about a new boiler. Still thinking about it?
            </p>
            <p className="bubble bubble-in">Yes, still need one.</p>
            <p className="bubble bubble-out">Shall we book your survey?</p>
          </div>
        </div>
        <div className="diary">
          {days.map((day, index) => (
            <span className="diary-day" key={index}>
              {day}
              <span className="diary-slot">
                {bookedDays.includes(index) && (
                  <span
                    className="diary-booked"
                    style={{
                      animationDelay: `${2.5 + bookedDays.indexOf(index) * 0.18}s`,
                    }}
                  >
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                )}
              </span>
            </span>
          ))}
        </div>
      </div>
      <figcaption>Illustration</figcaption>
    </figure>
  )
}
