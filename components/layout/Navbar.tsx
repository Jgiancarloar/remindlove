import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"

export default function Navbar() {
    return (
        <nav>
            <div className="bg-neutral-100 flex items-center justify-between max-w-7xl mx-auto p-5 w-full">
                <span>
                    Remind Love
                </span>
                <ul className="flex gap-5">
                    <li>Inicio</li>
                    <li>Editor</li>
                </ul>
                <Button className="hidden md:block">Comenzar</Button>
                <Button className="md:hidden">
                    <Menu />
                </Button>
            </div>
        </nav>
    );
}