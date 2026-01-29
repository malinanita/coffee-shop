import Image from "next/image";
import { CoffeeDrinks } from "@/types/coffee-drinks";

export default function CoffeeCard({ coffeeDrink }: { coffeeDrink: CoffeeDrinks}) {
    return (
        <div>
            <Image
              src={coffeeDrink.image ?? "/images/placeholder.jpg"}
              alt={coffeeDrink.name}
              width={90}
              height={130}
              className="w-90 h-130 object-cover"
            />
            <h3 className="text-lg py-2">{coffeeDrink.name}</h3>
            <p>{coffeeDrink.description}</p>
            { coffeeDrink.options ?
                <Image className="py-2" src="/images/milk-options.png" alt="Milk options available for coffee drink" height="40" width="40"/> 
                : null
            }
        </div>
    )
}