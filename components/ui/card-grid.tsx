import Image from "next/image";
import { CoffeeDrinks } from "@/types/coffee-drinks";
import CoffeeCard from "./coffee-card";

//export default function CardGrid(props: { coffees: CoffeeDrinks[] }) {
export default function CardGrid( { coffees }: { coffees: CoffeeDrinks[]} ) {
  return (
    <section className="pr-50">
      <h1 className="text-3xl py-3 text-center">Menu</h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
      {
        //props.coffees.map((coffeeDrink)=> (
        coffees.map((coffeeDrink)=> (
        <li key={coffeeDrink.id}>
          <CoffeeCard name={coffeeDrink.name} imgStr={coffeeDrink.image ?? "/images/placeholder.jpg"} />
        </li>))
      }
      </ul>
    </section>
  )
}