function TestimonialCard({ item }) {
  return (
    <article
      className={`card testimonial-card ${item.featured ? "testimonial-featured" : ""}`}
    >
      <p className="testimonial-quote">“{item.quote}”</p>
      <p className="testimonial-source">{item.source}</p>
      {item.context && <p className="testimonial-context">{item.context}</p>}
    </article>
  );
}

export default TestimonialCard;
