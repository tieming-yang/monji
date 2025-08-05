import Image from "next/image";

export default function Home() {

  console.log(process.env.TURSO_DATABASE_URL);
  console.log(process.env.TURSO_AUTH_TOKEN);
  return (
    <h1>hi</h1>
  );
}
