import { Glyph } from "./ShapeSprite";

/**
 * Peer review: real quotes from people Eva has worked with.
 * Only add quotes the person actually said and agreed to share with their name.
 * `shape` is what the quote vouches for: "dia3" regulatory, "tri3" strategy, "sq3" building, "sqg3" people.
 * The section stays hidden until at least one quote is added.
 */
type Review = { quote: string; name: string; role: string; context: string; shape: "dia3" | "tri3" | "sq3" | "sqg3" };

// Source: Eva's LPI 360 leadership report (March 2026), written comments from 1 manager and 4 co-workers.
// The report is anonymous, so these stay unattributed. Add named quotes in the same format.
const REVIEWS: Review[] = [
  { quote: "I appreciate how this leader commands a room with respect and makes everyone feel seen and heard.", name: "Anonymous reviewer", role: "360° leadership review (LPI), 2026", context: "Manager or coworker", shape: "sqg3" },
  { quote: "...she's always detailed and makes sure to cover everything when it comes to tasks and other delegations.", name: "Anonymous reviewer", role: "360° leadership review (LPI), 2026", context: "Manager or coworker", shape: "sq3" },
  { quote: "I most appreciate their supportive, proactive, and hard-working attitude.", name: "Anonymous reviewer", role: "360° leadership review (LPI), 2026", context: "Manager or coworker", shape: "sq3" },
];

const PeerReview = ({ reviews = REVIEWS }: { reviews?: Review[] }) => {
  if (reviews.length === 0) return null;
  return (
    <section className="sec" id="reviews">
      <div className="sec-head">
        <h2 className="cond">Peer review</h2>
        <p>From people I&rsquo;ve worked with.</p>
      </div>
      <div className="reviews">
        {reviews.map((r, i) => (
          <figure className={`rev r${(i % 4) + 1} grainy`} key={r.name + i}>
            <Glyph name={r.shape} className="rev-shape" />
            <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
            <figcaption>
              <b>{r.name}</b>
              <span className="mono">{r.role}</span>
              <span className="mono ctx">{r.context}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default PeerReview;
