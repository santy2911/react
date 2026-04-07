import { useState } from "react";

interface Columna<T> {
  cabecera: string;
  clave: keyof T;
}

interface DataTableProps<T> {
  datos: T[];
  columnas: Columna<T>[];
}

export function DataTable<T extends { id: string }>({ datos, columnas }: DataTableProps<T>) {
  const [idEditando, setIdEditando] = useState<string | null>(null);
  const [filaEditando, setFilaEditando] = useState<Partial<T> | null>(null);

  function handleEditar(fila: T) {
    setIdEditando(fila.id);
    setFilaEditando({ ...fila });
  }

  function handleCancelar() {
    setIdEditando(null);
    setFilaEditando(null);
  }

  return (
    <table border={1}>
      <thead>
        <tr>
          {columnas.map((col) => (
            <th key={String(col.clave)}>{col.cabecera}</th>
          ))}
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {datos.map((fila) => (
          <tr key={fila.id}>
            {columnas.map((col) => (
              <td key={String(col.clave)}>{String(fila[col.clave])}</td>
            ))}
            <td>
              {idEditando === fila.id ? (
                <button onClick={handleCancelar}>Cancelar</button>
              ) : (
                <button onClick={() => handleEditar(fila)}>Editar</button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}