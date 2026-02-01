import Image from "next/image";
import { CoffeeDrinks } from "@/types/coffee-drinks";
import Link from "next/link";

export default function CoffeeCard({ coffeeDrink }: { coffeeDrink: CoffeeDrinks}) {
    return (
      <Link href={`/menu/coffee/${coffeeDrink.id}`}
        className="block"
      >
        <Image
          src={coffeeDrink.image ?? "/images/placeholder.jpg"}
          alt={coffeeDrink.name}
          width={90}
          height={130}
          className="w-90 h-130 object-cover"
        />
        <h1 className="text-lg py-2">{coffeeDrink.name}</h1>
        <p>{coffeeDrink.description}</p>
        
        { coffeeDrink.options ?
            <Image className="py-2" src="/images/milk-options.png" alt="Milk options available for coffee drink" height="40" width="40"/> 
            : null
        }
      </Link>
    )
}