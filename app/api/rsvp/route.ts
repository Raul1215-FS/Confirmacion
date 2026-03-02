import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

type RsvpBody = {
    nombre: string;
    // correo: string;
    invitados: number;
    confirmacion: "yes" | "no";
};

export async function POST(request: Request) {
    try {
        const body = (await request.json()) as RsvpBody;

        // if (!body.nombre || !body.correo || !body.confirmacion) {
        if (!body.nombre || !body.confirmacion) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const client = await clientPromise;
        const db = client.db("rsvp_db");

        const result = await db.collection("confirmations").insertOne({
            ...body,
            createdAt: new Date(),
        });

        return NextResponse.json({
            ok: true,
            id: result.insertedId,
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}