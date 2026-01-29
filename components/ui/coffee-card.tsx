import Image from "next/image";

export default function CoffeeCard({name, imgStr}: {name: string, imgStr: string}) {
    return (
        <div>
            <Image
              src={imgStr}
              alt={name}
              width={90}
              height={130}
              className="w-90 h-130 object-cover"
            />
            <h3>{name}</h3>
        </div>
    )
}