"use client";

import { useState } from "react";
import styles from "./page.module.css";

const VIGILANTES = [
  "Carlos Gómez",
  "María Pérez",
  "Jorge Silva"
];

export default function Home() {
  const [nombreEmpleado, setNombreEmpleado] = useState("");
  const [ingresaComputador, setIngresaComputador] = useState(false);
  const [marcaComputador, setMarcaComputador] = useState("");
  const [serialComputador, setSerialComputador] = useState("");
  const [vigilanteTurno, setVigilanteTurno] = useState(VIGILANTES[0]);
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch("/api/ingresos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombreEmpleado,
          ingresaComputador,
          marcaComputador,
          serialComputador,
          vigilanteTurno
        })
      });

      if (res.ok) {
        setSuccess(true);
        // Reset form
        setNombreEmpleado("");
        setIngresaComputador(false);
        setMarcaComputador("");
        setSerialComputador("");
        
        setTimeout(() => setSuccess(false), 3000);
      } else {
        alert("Error al registrar, intente nuevamente.");
      }
    } catch (err) {
      alert("Error de conexión. Verifique su red.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.container}>
      <div className={styles.glassCard}>
        <div className={styles.header}>
          <h1 className={styles.title}>Control de Acceso</h1>
          <p className={styles.subtitle}>Registro de Entrada</p>
        </div>

        {success && (
          <div className={styles.successMessage}>
            ✓ ¡Ingreso registrado con éxito!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Nombre del Empleado</label>
            <input
              type="text"
              className={styles.input}
              placeholder="Ej. Juan Manuel Castro"
              value={nombreEmpleado}
              onChange={(e) => setNombreEmpleado(e.target.value)}
              required
            />
          </div>

          <label className={styles.checkboxContainer}>
            <input
              type="checkbox"
              checked={ingresaComputador}
              onChange={(e) => setIngresaComputador(e.target.checked)}
            />
            <span className={styles.checkboxLabel}>¿Ingresa con computador?</span>
          </label>

          <div className={`${styles.pcSection} ${!ingresaComputador ? styles.pcSectionDisabled : ""}`}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Marca del Computador</label>
              <input
                type="text"
                className={styles.input}
                placeholder="Ej. Dell, HP, Mac"
                value={marcaComputador}
                onChange={(e) => setMarcaComputador(e.target.value)}
                disabled={!ingresaComputador}
                required={ingresaComputador}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Serial del Computador</label>
              <input
                type="text"
                className={styles.input}
                placeholder="Ej. SN123456789"
                value={serialComputador}
                onChange={(e) => setSerialComputador(e.target.value)}
                disabled={!ingresaComputador}
                required={ingresaComputador}
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Persona que autoriza (Vigilante)</label>
            <select
              className={styles.input}
              value={vigilanteTurno}
              onChange={(e) => setVigilanteTurno(e.target.value)}
              required
            >
              {VIGILANTES.map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Guardando..." : "Registrar Ingreso"}
          </button>
        </form>
      </div>
    </main>
  );
}
