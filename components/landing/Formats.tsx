export default function Formats() {

    const formats = [
        {
            label: "Escritorio",
            resolution: "1920x1080"
        },
        {
            label: "Tablet",
            resolution: "1080x1920"
        },
        {
            label: "Móvil",
            resolution: "1080x1920"
        }
    ]

    return (
        <section className="px-5 py-10">
            <div className="max-w-7xl mx-auto w-full">
                <h2>
                    Formatos disponibles
                </h2>
                <div className="flex flex-wrap gap-5 justify-center rounded-lg w-full">
                    {formats.map((format) => (
                        <div
                            className="border max-w-72 p-5"
                            key={format.label}
                        >
                            <div className="h-40 w-full"></div>
                            <h3>{format.label}</h3>
                            <p>{format.resolution}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}