export default function ListaRegalos() {
    const regalos = ['Toallitas humedas',
        'Pañales (Etapa 3 en adelante)',
        'Ropa (Talla 6 meses en adelante)',
        'Sets de higiene',
        'O bien, lo que nazca de tu corazón'];

    return (
        <ul className="flex flex-wrap gap-2 mt-2">
            {regalos.map((regalo, index) => (
                // Se utiliza el índice o un ID único como key
                <li key={index} className="px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-sm">{regalo}</li>
            ))}
            <li key={5} className="px-3 py-1 rounded-full bg-pink-100 text-pink-700 ">❤️</li>
        </ul>
    );
}