
export default function Page() {

  return (
      <main className="px-8 py-8">
          <section>
          <h2>Menu</h2>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(35ch,1fr))] gap-4">
            <li>Espresso</li>
            <li>Latte</li>
            <li>Cortado</li>
          </ul>
        </section>
      </main>
    
  );
}
