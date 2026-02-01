import data from "@/data/coffees.json";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default async function CoffeePage({ params }:{ params: Promise<{id: string}> }){
    const { id } = await params
    
    const coffee = data.items.find((coffee)=> coffee.id === Number(id))

    if(!coffee) notFound()
    return (
      <main className="px-20 py-13">
        <Link href="../" className="block text-left mb-6">&larr; Back</Link>
        <article className="flex flex-col md:flex-row items-center md:items-start">
          <Image
            src={coffee.image ?? "/images/placeholder.jpg"}
            alt=""
            width={400}
            height={600}
            className="
              w-48
              md:w-[420px]
              lg:w-[520px]
              h-auto
              object-cover
              rounded-xl
            "
          />

          <div className="md:px-10 mt-4 md:mt-0 text-center md:text-left">
            <h1 className="text-3xl py-2">{coffee.name}</h1>
            <span>{coffee.description}</span>
            
            { coffee.options ? <p className="py-2">Can be served with: {coffee.options}</p>: null}
            
            { coffee.options ?
              <Image className="py-2" src="/images/milk-options.png" alt="Milk options available for coffee drink" height="40" width="40"/>
              : null
            }
          </div>
        </article>
      </main>)
}