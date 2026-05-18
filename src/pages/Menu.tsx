import AnimatedPage from "../components/AnimatedPage";
import Revealer from "../components/Revealer";
import { images } from "../content/assets";
import { popularMenu } from "../content/menu";

export default function Menu() {
  return (
    <AnimatedPage>
      <section className="page-hero compact" aria-labelledby="menu-title">
        <Revealer>
          <p className="eyebrow">Kopi, teh, non kopi, kudapan</p>
          <h1 id="menu-title">Menu Asli 88Club</h1>
          <p>
            Lihat menu board asli dulu. Harga mulai 5K, cocok buat ngopi sore sampai
            malam.
          </p>
        </Revealer>
      </section>

      <section className="section menu-board" aria-labelledby="full-menu-title">
        <Revealer className="section-heading centered">
          <p className="eyebrow">Menu board</p>
          <h2 id="full-menu-title">Pilih Langsung dari Board</h2>
        </Revealer>
        <Revealer>
          <article className="menu-glass-holder" data-testid="menu-glass-holder">
            <div className="menu-holder-toolbar" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="menu-image-scroll">
              <img src={images.fullMenu} alt="88club full menu board" />
            </div>
          </article>
        </Revealer>
      </section>

      <section className="section" aria-labelledby="popular-title">
        <Revealer className="section-heading centered">
          <p className="eyebrow">Pilihan cepat</p>
          <h2 id="popular-title">Favorit yang Sering Dicari</h2>
        </Revealer>
        <div className="card-grid three">
          {popularMenu.map((item, index) => (
            <Revealer key={item.name} delay={index * 0.08}>
              <article className="menu-card tall">
                <img src={item.image} alt={item.name} />
                <div>
                  <div className="card-meta">
                    <span className="price">{item.price}</span>
                    {item.tags?.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            </Revealer>
          ))}
        </div>
      </section>
    </AnimatedPage>
  );
}
