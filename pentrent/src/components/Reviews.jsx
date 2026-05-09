import { reviews } from '../data';

const Reviews = () => {
  return (
    <section className="section">
      <p className="section-eyebrow">Latest reviews</p>
      <div className="reviews-grid">
        {reviews.map((review, index) => (
          <div key={index} className="review-card">
            <div className="stars">{'★★★★★'.slice(0, review.stars)}</div>
            <div className="rev-title">{review.title}</div>
            <div className="rev-sub">{review.sub}</div>
            <div className="rev-author">{review.author}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;