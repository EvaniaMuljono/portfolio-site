import { Glyph } from "./ShapeSprite";

/**
 * Peer review: real quotes from people Eva has worked with, shown as open pull quotes
 * (no boxes, so they read differently from the tiles that show her work).
 * Only add quotes the person actually said and agreed to share.
 * `shape` is what the quote vouches for: "dia3" regulatory, "tri3" strategy, "sq3" execution, "sqg3" people.
 * The section stays hidden until at least one quote is added.
 */
type Review = { quote: string; shape: "dia3" | "tri3" | "sq3" | "sqg3" };

// Source: Eva's LPI 360 leadership report (March 2026), written comments from 1 manager and 4 coworkers.
// The report is anonymous, so the attribution is shared and shown once under the heading.
const SOURCE = "Anonymous comments from my 360° leadership review (LPI), 2026. Rated by my manager and 4 coworkers.";
const REVIEWS: Review[] = [
  { quote: "I appreciate how this leader commands a room with respect and makes everyone feel seen and heard.", shape: "sqg3" },
  { quote: "...she's always detailed and makes sure to cover everything when it comes to tasks and other delegations.", shape: "sq3" },
  { quote: "I most appreciate their supportive, proactive, and hard-working attitude.", shape: "sq3" },
];

const PeerReview = ({ reviews = REVIEWS }: { reviews?: Review[] }) => {
  if (reviews.length === 0) return null;
  return (
    <section className="sec" id="reviews">
      <div className="sec-head">
        <h2 className="cond">Peer review</h2>
        <p>{SOURCE}</p>
      </div>
      <div className="quotes">
        {reviews.map((r, i) => (
          <figure className={`pq q${(i % 3) + 1}`} key={i}>
            <span className="pq-mark cond" aria-hidden="true">&ldquo;</span>
            <blockquote>{r.quote}</blockquote>
            <Glyph name={r.shape} className="pq-shape" />
          </figure>
        ))}
      </div>
    </section>
  );
};

export default PeerReview;
