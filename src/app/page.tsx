import { initializeDatabase, turso } from "@/lib/turso";

export default async function Home() {
    const { rows } = await turso.execute("SELECT * FROM notes");
    if (!rows) {
        return <div>No data found</div>;
    }

  return (
    <main>

      <ul>
      {rows.map((row) => (
        <li key={row.id}>
          <h2>{row.title}</h2>
          <p>{row.content}</p>
        </li>
      ))}
    </ul>

      
    </main>
  );
}
