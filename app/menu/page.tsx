import data from "@/data/coffees.json";
import CardGrid from "@/components/ui/card-grid";

export default function Page() {
  // const coffeeDrinks = data.items;
  // destructuring
  const {items: coffeeDrinks} = data; 

  return (
    <main className="px-13 py-8 dark:bg-[#54270A]">
      <CardGrid coffees={coffeeDrinks}/>
    </main>
  );
}
