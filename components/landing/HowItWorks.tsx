export default function HowItWorks() {
    
    const steps = [
        {
            step: "1",
            label: "Sube tus fotos",
            description: "Agrega tus mejores fotos desde tu dispositivo."
        },
        {
            step: "2",
            label: "Personaliza",
            description: "Edita títulos, descripciones, colores y más."
        },
        {
            step: "3",
            label: "Descarga",
            description: "Elige el formato y descarga tu wallpaper en alta calidad."
        }
    ]

    return (
        <section className="px-5 py-10">
            <div className="max-w-7xl mx-auto w-full">
                <h2>
                    ¿Cómo funciona Remind Love?
                </h2>
                <div className="gap-5 grid grid-cols-1 md:grid-cols-3">
                    {steps.map((step, index) => (
                        <div key={index}>
                            <div className="border h-14 rounded-full w-14"></div>
                            <h3>{step.step}. {step.label}</h3>
                            <p>{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}