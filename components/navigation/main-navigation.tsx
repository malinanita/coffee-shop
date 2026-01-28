import Link from "next/link";

const menu = [
    {title: "HOME", href:"/"},
    {title: "MENU", href:"/menu"},
    {title: "ABOUT", href:"/about"},
    {title: "CONTACT", href:"/contact"}
]

export default function MainNavigation() {
    return (
        <nav className="fixed top-0 right-0 z-50 h-screen bg-[#BB784A] dark:bg-neutral-800/80">
        <div className="h-full px-7 py-17 flex items-start">
            <ul className="flex flex-col gap-8 items-center">
            {menu.map((item) => (
                <li key={item.href}>
                <Link
                    href={item.href}
                    className="text-amber-50 hover:text-amber-900"
                >
                    {item.title}
                </Link>
                </li>
            ))}
            </ul>
        </div>
        </nav>
    );
}