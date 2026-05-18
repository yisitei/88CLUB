import { Instagram, MapPin, Menu as MenuIcon } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage";
import Revealer from "../components/Revealer";
import { cafeInfo, contactDetails } from "../content/site";

export default function Contact() {
  return (
    <AnimatedPage>
      <section className="page-hero compact" aria-labelledby="contact-title">
        <Revealer>
          <p className="eyebrow">Contact</p>
          <h1 id="contact-title">Langsung Datang atau DM</h1>
          <p>
            Buat cafe kecil, paling cepat langsung buka Maps, cek Instagram, atau
            lihat menu sebelum berangkat.
          </p>
        </Revealer>
      </section>

      <section className="section contact-layout">
        <Revealer>
          <aside className="contact-card" aria-label="Cafe details">
            {contactDetails.map((item) => {
              const Icon = item.icon;
              return (
                <div className="contact-detail" key={item.label}>
                  <Icon size={22} aria-hidden="true" />
                  <div>
                    <h2>{item.label}</h2>
                    {item.href ? (
                      <a className="contact-link" href={item.href} target="_blank" rel="noreferrer">
                        {item.value}
                      </a>
                    ) : (
                      <p>{item.value}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </aside>
        </Revealer>

        <Revealer delay={0.08}>
          <section className="contact-actions" aria-labelledby="contact-actions-title">
            <p className="eyebrow">Aksi cepat</p>
            <h2 id="contact-actions-title">Mau ke 88Club?</h2>
            <p>
              Klik Maps untuk rute ke {cafeInfo.area}. Kalau mau lihat update harian,
              cek Instagram 88Club dulu.
            </p>

            <div className="quick-action-list">
              <a className="quick-action primary" href={cafeInfo.mapsUrl} target="_blank" rel="noreferrer">
                <MapPin size={22} aria-hidden="true" />
                <span>
                  <strong>Buka Maps</strong>
                  <small>Rute ke Bangsri, Sukodono</small>
                </span>
              </a>
              <a
                className="quick-action"
                href={cafeInfo.instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Instagram size={22} aria-hidden="true" />
                <span>
                  <strong>Lihat Instagram</strong>
                  <small>{cafeInfo.instagramLabel}</small>
                </span>
              </a>
              <Link className="quick-action" to="/menu">
                <MenuIcon size={22} aria-hidden="true" />
                <span>
                  <strong>Lihat Menu</strong>
                  <small>Kopi, teh, non kopi, kudapan</small>
                </span>
              </Link>
            </div>
          </section>
        </Revealer>
      </section>
    </AnimatedPage>
  );
}
