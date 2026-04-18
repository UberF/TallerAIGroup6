import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// Ruta al archivo JSON
const DB_PATH = path.join(process.cwd(), "data.json");

// Helper para leer base de datos
function readDB() {
  try {
    const data = fs.readFileSync(DB_PATH, "utf8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Helper para escribir a la base de datos
function writeDB(data: any) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");
}

export async function GET() {
  const data = readDB();
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Validar requerimientos básicos
    if (!body.nombreEmpleado || typeof body.ingresaComputador !== "boolean" || !body.vigilanteTurno) {
      return NextResponse.json({ error: "Faltan campos obligatorios" }, { status: 400 });
    }

    const {
      nombreEmpleado,
      ingresaComputador,
      marcaComputador,
      serialComputador,
      vigilanteTurno
    } = body;

    const newRegistro = {
      id: crypto.randomUUID(),
      nombreEmpleado,
      fechaHoraEntrada: new Date().toISOString(),
      ingresaComputador,
      marcaComputador: ingresaComputador ? marcaComputador : "",
      serialComputador: ingresaComputador ? serialComputador : "",
      vigilanteTurno,
    };

    const currentData = readDB();
    currentData.push(newRegistro);
    writeDB(currentData);

    return NextResponse.json({ message: "Ingreso registrado correctamente", data: newRegistro }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Ocurrió un error guardando el registro" }, { status: 500 });
  }
}
