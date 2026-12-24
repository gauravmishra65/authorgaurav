import NewsletterForm from './NewsletterForm';
export default function HomeNewsletter() {
  return <section id="reader-circle" className="home-newsletter" aria-labelledby="home-newsletter-heading">
    <div className="editorial-container home-newsletter-grid"><div><p className="editorial-kicker">The Reader Circle</p><h2 id="home-newsletter-heading">A letter,<br />now and then.</h2><p>One email a month with new releases and the stories behind the books. Choose your reading interests. Unsubscribe anytime.</p></div><NewsletterForm id="strip-email" layout="editorial" buttonLabel="Join the Reader Circle" source="homepage-reader-circle" showGenrePreference /></div>
  </section>;
}
