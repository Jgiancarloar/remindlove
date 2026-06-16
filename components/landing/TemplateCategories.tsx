import { Button } from "../ui/button";

export default function TemplateCategories() {

    const styles = [
        {
            title: "Netflix style",
            description: "Posters y portadas al estilo de series y películas",
        },
        {
            title: "Spotify style",
            description: "Portadas de álbumes y canciones al estilo de Spotify",
        },
        {
            title: "Disney+ style",
            description: "Portadas de películas y series al estilo de Disney+",
        }
    ]

    return (
        <section className="px-5 py-10">
            <div className="max-w-7xl mx-auto w-full">
                <h2>
                    Elige tu estilo
                </h2>
                <div className="flex flex-wrap gap-5 justify-center">
                    {styles.map((style, index) => (
                        <div
                            className="border flex flex-col rounded-lg w-56 lg:w-64"
                            key={index}
                        >
                            <div className="bg-neutral-100 border-b flex h-40 items-center justify-center rounded-t-lg">
                                <div className="bg-neutral-500 h-20 rounded-full w-20"></div>
                            </div>
                            <div className="p-2">
                                <h3>{style.title}</h3>
                                <p>{style.description}</p>
                                <Button className="text-xs">Usar plantilla</Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}