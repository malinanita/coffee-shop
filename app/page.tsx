import Image from "next/image";

export default function Home() {
  return (
      <>
      <section className="relative h-screen w-full">
        <Image
            src="/images/hero.png"
            alt="Coffee shop aestetic"
            fill
            priority
            className="object-cover object-top"
          />


        <div className="absolute z-10 right-[20em] top-1/2 -translate-y-3/5 flex flex-col items-center text-amber-900">
          {/* Logo */}
          <Image
            src="/images/logo.png"
            alt="Logo: Oak Café, est. 2003"
            width={120}
            height={120}
            priority
            className="mb-6"
          
          />
          {/* Text */}
          <div>
            <h1 className="text-7xl font-bold leading-tight">
              COFFEE
            </h1>
            <p className="mt-4 text-lg">
              THE GOOD WAY
            </p>
          </div>
        </div>
      </section>
      <main className="px-8 py-8">
        <section >Cards...</section>
      </main>
    </>
  );
}
