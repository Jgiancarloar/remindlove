import { Button } from "@/components/ui/button";

export default function Hero() {
    return (
        <section className="px-5 py-10">
            <div className="flex flex-col md:flex-row md:items-center gap-5 max-w-7xl mx-auto w-full">
                <div className="w-full">
                    <h3>
                        Crea wallpapers estilo Netflix, Spotify y más
                    </h3>
                    <h1>
                        Convierte tus recuerdos en wallpapers épicos
                    </h1>
                    <p>
                        Crea posters y portadas personalizadas inspiradas en plataformas como Netflix, Spotify y más, usando tus propias fotos y textos.
                    </p>
                    <div>
                        <Button>Comenzar</Button>
                        <Button variant="outline">Ver plantillas</Button>
                    </div>
                </div>
                <div className="bg-neutral-100 flex items-center justify-center w-full">
                    <div className="bg-neutral-500 h-[400px] w-[250px]" />
                </div>
            </div>
        </section>
    );
}