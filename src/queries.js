import { pool } from "./db.js"

export const getJoyas = async (limits, page, order_by) => {
  const [col, direction] = order_by.split("_");
  const offset = (page - 1) * limits

  const sql = `
    SELECT * FROM inventario
    ORDER BY ${col} ${direction}
    LIMIT $1 OFFSET $2
  `

  const { rows } = await pool.query(sql, [limits, offset]);
  return rows;
}

export const getJoyasFiltradas = async (precio_min, precio_max, categoria, metal) => {
  const sql = `
    SELECT * FROM inventario
    WHERE precio >= $1
      AND precio <= $2
      AND categoria = $3
      AND metal = $4
  `

  const { rows } = await pool.query(sql, [
    precio_min,
    precio_max,
    categoria,
    metal
  ])

  return rows
}
