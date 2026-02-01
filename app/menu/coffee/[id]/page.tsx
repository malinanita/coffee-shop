import data from "@/data/coffees.json";
import { notFound } from "next/navigation";

export default async function CoffeePage({ params }:{ params: Promise<{id: string}> }){
    const { id } = await params
    
    const coffee = data.items.find((coffee)=> coffee.id === Number(id))

    if(!coffee) notFound()
    return <div>Coffee {coffee.name}</div>
}