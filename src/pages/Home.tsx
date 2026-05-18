import { motion } from "framer-motion";
import { ArrowRight, Instagram, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage";
import Revealer from "../components/Revealer";
import { images } from "../content/assets";
import { cafeInfo, craftHighlights, homeStats } from "../content/site";
import { popularMenu } from "../content/menu";

export default function Home() {
  return (
    <AnimatedPage>
      <section className="hero" aria-labelledby="home-title">
        <img className="hero-image" src={images.heroCafe} alt="" aria-hidden="true" />
        <div className="hero-overlay" />
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">88club cafe</p>
          <h1 id="home-title">Ngopi Malam di Sidoarjo</h1>
          <p className="hero-copy">
            Buka {cafeInfo.open}. Tempat santai di {cafeInfo.area} buat kopi,
            teh, kudapan, dan ngobrol sampai malam.
          </p>
          <div className="hero-actions">
            <a className="button primary" href={cafeInfo.mapsUrl} target="_blank" rel="noreferrer">
              Buka Maps
              <MapPin size={18} aria-hidden="true" />
            </a>
            <Link className="button ghost" to="/menu">
              Lihat Menu
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a
              className="button ghost"
              href={cafeInfo.instagramUrl}
              target="_blank"
              rel="noreferrer"
            >
              Lihat Instagram
              <Instagram size={18} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </section>

      <section className="section story-grid" aria-labelledby="story-title">
        <Revealer className="story-copy">
          <p className="eyebrow">Buat mampir malam</p>
          <h2 id="story-title">Dari Sore Sampai Lewat Tengah Malam</h2>
          <p>
            88Club dibuat buat orang yang butuh tempat singgah setelah aktivitas:
            ngopi, makan ringan, atau lanjut ngobrol bareng teman.
          </p>
          <p>
            Tinggal buka Maps, datang ke Bangsri, Sukodono, lalu pilih menu langsung
            dari board 88Club.
          </p>
        </Revealer>

        <Revealer className="story-media" delay={0.1}>
          <img src={images.quietInterior} alt="Warm 88club interior with soft lighting" />
        </Revealer>
      </section>

      <section className="section stats-strip" aria-label="Cafe highlights">
        {homeStats.map((item, index) => (
          <Revealer key={item.label} delay={index * 0.06}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </Revealer>
        ))}
      </section>

      <section className="section" aria-labelledby="featured-title">
        <Revealer className="section-heading centered">
          <p className="eyebrow">Menu yang gampang dipesan</p>
          <h2 id="featured-title">Favorit dari Menu 88Club</h2>
        </Revealer>
        <div className="card-grid three">
          {popularMenu.map((item, index) => (
            <Revealer key={item.name} delay={index * 0.08}>
              <article className="menu-card">
                <img src={item.image} alt={item.name} />
                <div>
                  <span className="price">{item.price}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            </Revealer>
          ))}
        </div>
      </section>

      <section className="section highlight-band" aria-labelledby="craft-title">
        <div className="section-heading">
          <p className="eyebrow">Info praktis</p>
          <h2 id="craft-title">Sebelum Berangkat ke 88Club</h2>
        </div>
        <div className="highlight-list">
          {craftHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="highlight-item">
                <Icon size={24} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section visit-panel" aria-labelledby="visit-title">
        <Revealer>
          <p className="eyebrow">Langsung ke lokasi</p>
          <h2 id="visit-title">Buka Maps, Datang Malam Ini</h2>
          <p>
            Buka {cafeInfo.open}, tutup Kamis. Simpan rute biar gampang balik lagi.
          </p>
        </Revealer>
        <Revealer className="visit-details" delay={0.1}>
          <MapPin size={24} aria-hidden="true" />
          <a href={cafeInfo.mapsUrl} target="_blank" rel="noreferrer">
            {cafeInfo.mapsLabel}
          </a>
        </Revealer>
      </section>
    </AnimatedPage>
  );
}
