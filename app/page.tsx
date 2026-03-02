"use client";

import { useState, FormEvent } from "react";
import ListaRegalos from "./listaRegalos";

type FormData = {
    nombre: string;
    // correo: string;
    invitados: number;
    confirmacion: "yes" | "no";
};

const initialForm: FormData = {
    nombre: "",
    invitados: 0,
    confirmacion: "yes",
};

export default function RsvpPage() {
    const [form, setForm] = useState<FormData>(initialForm);

    const [loading, setLoading] = useState(false);


    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const res = await fetch("/api/rsvp", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(form),
        });

        setForm(initialForm);
        setLoading(false);

        if (!res.ok) {
            alert("Error al enviar la confirmación");
            return;
        }

        alert("¡Gracias por confirmar tu asistencia!");
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white p-6 rounded-xl shadow"
            >
                <h1 className="text-3xl font-bold text-pink-600 text-center">
                    🎀 Baby Shower de Mía
                </h1>
                <h1 className="text-2xl font-semibold mb-6 text-center">
                    Confirma tu asistencia
                </h1>

                {/* Nombre */}
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">
                        👤 Nombre completo
                    </label>
                    <input
                        type="text"
                        required
                        className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        value={form.nombre}
                        onChange={(e) =>
                            setForm({ ...form, nombre: e.target.value })
                        }
                    />
                </div>

                {/* Email */}
                {/* <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">
                        Correo electrónico
                    </label>
                    <input
                        type="email"
                        required
                        className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        value={form.correo}
                        onChange={(e) =>
                            setForm({ ...form, correo: e.target.value })
                        }
                    />
                </div> */}

                {/* Asistencia */}
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">
                        🎟️ ¿Asistirás?
                    </label>

                    <div className="flex gap-4 mt-[20] mb-[20] justify-evenly ">
                        <div className="bg-green-200 p-[9] rounded-lg">
                            <label className="flex items-center gap-2 text-sm">
                                <input
                                    type="radio"
                                    name="attendance"
                                    value="yes"
                                    checked={form.confirmacion === "yes"}
                                    onChange={() =>
                                        setForm({ ...form, confirmacion: "yes" })
                                    }
                                />
                                Sí
                            </label>
                        </div>


                        <div className="bg-rose-200 p-[9] rounded-lg">
                            <label className="flex items-center gap-2 text-sm">
                                <input
                                    type="radio"
                                    name="attendance"
                                    value="no"
                                    checked={form.confirmacion === "no"}
                                    onChange={() =>
                                        setForm({ ...form, confirmacion: "no" })
                                    }
                                />
                                No
                            </label>
                        </div>

                    </div>
                </div>

                {/* Invitados */}
                {form.confirmacion === "yes" && (
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">
                            👨‍👩‍👧 Número de invitados
                        </label>
                        <input
                            type="number"
                            min={0}
                            className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            value={form.invitados}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    invitados: Number(e.target.value),
                                })
                            }
                        />
                    </div>
                )}

                {/* Mensaje */}
                <div className="mb-6">
                    <label className="block text-sm font-medium mb-1">
                        🎁 Sugerencias de regalos
                    </label>

                    <ListaRegalos />

                    {/* <textarea
                        rows={3}
                        className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        value={form.mensaje}
                        onChange={(e) =>
                            setForm({ ...form, mensaje: e.target.value })
                        }
                    /> */}
                </div>

                <button
                    disabled={loading}
                    type="submit"
                    className="w-full mt-6 py-3 rounded-xl
bg-gradient-to-r from-pink-400 to-pink-600
text-white font-semibold text-lg shadow-md"
                >
                    {loading ? "Enviando..." : "Confirmar"}
                </button>
            </form>
        </div>
    );
}