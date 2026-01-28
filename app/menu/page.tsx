import coffeeDrinks from "@/data/coffees.json";
import Image from "next/image";

export default function Page() {
  // const coffees = coffeeDrinks.items;
  // destructuring
  const {items: coffees} = coffeeDrinks; 

  return (
      <main className="px-8 py-8">
        <section className="pr-50">
          <h1 className="text-3xl py-3 text-center">Menu</h1>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {
              coffees.map((coffeeDrink)=> (
                <li key={coffeeDrink.id}>
                  <Image 
                    src={coffeeDrink.image}
                    alt={coffeeDrink.name}
                    width={90} 
                    height={130}
                    className="w-90 h-130 object-cover"
                  />
                  <h3>{coffeeDrink.name}</h3>
                </li>))
            }
          </ul>
        </section>
      </main>
    
  );
}
