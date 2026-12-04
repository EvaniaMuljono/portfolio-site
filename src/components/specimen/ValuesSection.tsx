// Values, each paired with a real photo from /public/photos.
const VALUES = [
  {
    title: "People-Driven",
    text: "Start with the people a problem affects.",
    photo: "/photos/volunteer.jpg",
    alt: "Eva volunteering at a gift-wrapping drive",
    position: "center 30%",
  },
  {
    title: "Stewardship",
    text: "Multiply what you're given.",
    photo: "/photos/presenting.jpg",
    alt: "Eva presenting analysis to her MBA class",
    position: "center 40%",
  },
  {
    title: "Community",
    text: "Markets are communities of real people.",
    photo: "/photos/church.jpg",
    alt: "Eva with her church community",
    position: "center 60%",
  },
];

const ValuesSection = () => (
  <section className="sec" id="values">
    <div className="sec-head">
      <h2 className="cond">Values</h2>
    </div>
    <div className="values">
      {VALUES.map((v, i) => (
        <article className={`val v${i + 1} grainy`} key={v.title}>
          <div className="fig"><div className="ph"><img src={v.photo} alt={v.alt} loading="lazy" style={{ objectPosition: v.position }} /></div></div>
          <div className="txt">
            <h3 className="cond">{v.title}</h3>
            <p>{v.text}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default ValuesSection;
