import Link from "next/link";

const menu = [
    {title: "Home", href:"/"},
    {title: "Menu", href:"/menu"},
    {title: "About", href:"/about"},
    {title: "Contact", href:"/contact"}
]

export default function MainNavigation() {
    return (
        <nav className="fixed top-0 right-0 z-50 h-screen bg-neutral-100/80 dark:bg-neutral-800/80">
        <div className="h-full px-6 py-8 flex items-start">
            <ul className="flex flex-col gap-4">
            {menu.map((item) => (
                <li key={item.href}>
                <Link
                    href={item.href}
                    className="hover:underline"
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