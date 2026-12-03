import Image from "next/image";

export default function Home() {
  return (
    <main className="poster">
      <Image
        src="/kobe-bryant-poster.png"
        alt="Kobe Bryant career highlights poster"
        fill
        priority
        sizes="100vw"
        className="poster__image"
      />
    </main>
  );
}