const questions = [
  {
    q: 'How does it work?',
    a: 'You pay a £300 setup fee so we can get the system set up. There is no agency or management fee. We run the system for 7 days and aim to get you at least 4 booked surveys. If we don’t, we run another 14 days for free, with no extra management fee and no extra upfront cost. After that, we only get paid per booked survey.',
  },
  {
    q: 'What do I pay?',
    a: 'A £300 setup fee. No agency or management fee. Then a fixed fee per booked survey, agreed on your call.',
  },
  {
    q: 'What counts as a booked survey?',
    a: 'A homeowner or decision-maker in your service area who wants an installation (not a repair or servicing), has real intent, and has agreed a survey time that you’ve confirmed.',
  },
  {
    q: 'How many quotes do I need?',
    a: 'At least 100 quotes sent in the last 6 to 12 months. That’s the minimum we need to be confident of hitting our target of 4 booked surveys. With fewer, the sprint won’t give you a fair result, so we’d suggest our separate plan instead. Book a call and we’ll talk it through.',
  },
  {
    q: 'Won’t some of those people have bought elsewhere already?',
    a: 'Yes, some will have. That’s expected. These are people who asked you for a price recently, and some are still undecided. We find out which ones, and book those into surveys.',
  },
  {
    q: 'What if I don’t have a list of old quotes?',
    a: 'We have a separate plan to still get you customers. Book a call with our team and we’ll talk it through.',
  },
  {
    q: 'Does this work for heat pumps and air conditioning as well as boilers?',
    a: 'Yes. If you quote for installations and the quote didn’t book, it can be revived.',
  },
  {
    q: 'What do you need from me?',
    a: 'Access to your list of at least 100 recent quotes, and your survey availability.',
  },
  {
    q: 'How quickly will I see results?',
    a: 'The sprint runs for 7 days, and booked surveys appear in your diary as homeowners respond.',
  },
]

export function Faq() {
  return (
    <section className="faq" aria-labelledby="faq-title">
      <div className="wrap split">
        <h2 id="faq-title" className="reveal">
          FAQ
        </h2>
        <div>
          {questions.map(({ q, a }, index) => (
            <details key={q} open={index === 0}>
              <summary>
                <h3>{q}</h3>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 4v16M4 12h16" />
                </svg>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
