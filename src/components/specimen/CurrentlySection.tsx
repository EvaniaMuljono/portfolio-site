// "Currently": the human side. Update these whenever they change.
const NOW = [
  { label: "Reading", what: "Never Split the Difference", note: "works for shopping too ;)" },
  { label: "Learning", what: "Financial modeling", note: "and when to stop over-analyzing" },
  { label: "Eating", what: "Spicy food in San Jose", note: "ask me for a rec" },
  { label: "Building", what: "This portfolio, finally", note: "ask how many rewrites" },
];

const CurrentlySection = () => (
  <section className="sec" id="currently">
    <div className="sec-head">
      <h2 className="cond">Currently</h2>
    </div>
    <div className="now">
      {NOW.map((n) => (
        <div className="now-i" key={n.label}>
          <span className="mono">{n.label}</span>
          <b>{n.what}</b>
          <span className="q">{n.note}</span>
        </div>
      ))}
    </div>
  </section>
);

export default CurrentlySection;
