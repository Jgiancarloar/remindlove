export default function PopularTemplates() {

const templates = [
    {
        tag: "Serie",
        title: "Drama series"
    },
    {
        tag: "Película",
        title: "Movie poster"
    },
    {
        tag: "Álbum",
        title: "Music cover"
    },
    {
        tag: "Pareja",
        title: "Love story"
    }
]

    return (
        <section className="px-5 py-10">
            <div className="max-w-7xl mx-auto w-full">
                <h2>Plantillas populares</h2>
                <div className="flex flex-wrap gap-5 justify-center">
                    {templates.map((template, index) => (
                        <div 
                        className="borderflex flex-col w-60"
                        key={index}
                        >
                            <div className="bg-neutral-500 h-60 w-full">

                            </div>
                            <div>
                            <span>{template.tag}</span>
                            <h3>{template.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}