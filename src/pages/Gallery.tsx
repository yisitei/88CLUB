import AnimatedPage from "../components/AnimatedPage";
import Revealer from "../components/Revealer";
import { galleryItems } from "../content/gallery";

export default function Gallery() {
  return (
    <AnimatedPage>
      <section className="page-hero compact centered" aria-labelledby="gallery-title">
        <Revealer>
          <p className="eyebrow">Gallery</p>
          <h1 id="gallery-title">Suasana 88Club</h1>
          <p>
            Lihat sedikit suasana tempatnya sebelum mampir ke Bangsri, Sukodono.
          </p>
        </Revealer>
      </section>

      <section className="section gallery-grid" aria-label="88club gallery">
        {galleryItems.map((item, index) => (
          <Revealer key={item.title} delay={index * 0.07}>
            <article className={`gallery-card ${item.tone}`}>
              <img src={item.image} alt={item.title} />
              <div className="gallery-caption">
                <span>{item.tone}</span>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
            </article>
          </Revealer>
        ))}
      </section>
    </AnimatedPage>
  );
}
