import data from "@/data/coffees.json";

export default async function CoffeePage({ params }:{ params: Promise<{id: string}> }){
    const { id } = await params
    
    const coffee = data.items.find((coffee)=> coffee.id === Number(id))
    return <div>Coffee {coffee?.name}</div>
}