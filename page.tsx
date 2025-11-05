import Image from "next/image";

export default function Home() {
  return (
    <section style={{ padding: "2rem", textAlign: "center" }}>
      <Image
        src="/profile.jpg"
        alt="Profile Picture"
        width={150}
        height={150}
        style={{ borderRadius: "50%" }}
      />
      <h1 style={{ marginTop: "1rem" }}>Hi, I’m Unperturbed</h1>
      <p>
        I’m a passionate web developer who loves building modern web
        applications using React, Next.js, and TypeScript.
      </p>
      <p>Scroll through my work and get to know more about what I do 👇</p>
    </section>
  );
}
