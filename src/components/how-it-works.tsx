const steps = [
  {
    title: 'We set up your system.',
    text: 'You pay a £300 setup fee. No agency or management fee.',
  },
  {
    title: 'We run it for 7 days.',
    text: 'We contact your past quotes and enquiries by call, text and email, and find who is genuinely still interested.',
  },
  {
    title: 'Booked surveys land in your diary.',
    text: 'You only deal with homeowners who are ready to book a survey.',
  },
]

export function HowItWorks() {
  return (
    <section className="how" aria-labelledby="how-title">
      <div className="wrap split">
        <h2 id="how-title" className="reveal">
          How it works
        </h2>
        <div className="how-run">
          <span className="how-line" aria-hidden="true" />
          <ol>
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="how-number">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <span className="how-end" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  )
}
