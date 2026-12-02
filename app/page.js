import Image from "next/image";

export default function Home() {
  return (
    <main className="hero">
      <div className="hero__grid" aria-hidden="true" />

      <div className="hero__content">
        <div className="hero__portrait">
          <Image
            src="/ck-portrait.png"
            alt="CK Taller"
            fill
            priority
            sizes="(max-width: 700px) 80vw, 40vw"
            className="hero__image"
          />
        </div>

        <section className="hero__info" aria-labelledby="player-name">
          <h1 id="player-name">CK TALLER</h1>

          <ul className="hero__stats">
            <li><span>20</span><span>- Max Points</span></li>
            <li><span>44</span><span>- Rebounds</span></li>
            <li><span>99</span><span>- Total</span></li>
          </ul>
        </section>
      </div>
    </main>
  );
}