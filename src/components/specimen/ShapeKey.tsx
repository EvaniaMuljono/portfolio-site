import { Glyph } from "./ShapeSprite";

// Every shape on the page means one thing. Keep this list and the shapes used elsewhere in sync.
const KEY = [
  { shape: "dia3", label: "Regulatory", examples: "510(k), CLIA" },
  { shape: "tri3", label: "Strategy", examples: "GTM, markets" },
  { shape: "sq3", label: "Execution", examples: "Launches, operations" },
  { shape: "sqg3", label: "People", examples: "Sales, leadership" },
];

const ShapeKey = () => (
  <section className="key" aria-label="Shape key">
    <div className="key-h"><b>Shape key</b></div>
    {KEY.map((k) => (
      <div className="ki" key={k.label}>
        <Glyph name={k.shape} />
        <div>
          <b>{k.label}</b>
          <span className="mono">{k.examples}</span>
        </div>
      </div>
    ))}
  </section>
);

export default ShapeKey;
