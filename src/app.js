import express from "express"
import dotenv from "dotenv"
import { getJoyas, getJoyasFiltradas } from "./queries.js"
import { logRequest } from "./middlewares.js"

dotenv.config()

const app = express()
app.use(logRequest)

// GET /joyas
app.get("/joyas", async (req, res) => {
  try {
    const { limits = 6, page = 1, order_by = "id_ASC" } = req.query

    const joyas = await getJoyas(Number(limits), Number(page), order_by)

    const hateoas = {
      totalJoyas: joyas.length,
      links: {
        self: `/joyas?limits=${limits}&page=${page}&order_by=${order_by}`
      },
      data: joyas.map((j) => ({
        id: j.id,
        nombre: j.nombre,
        href: `/joyas/${j.id}`
      }))
    }

    res.json(hateoas)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// GET /joyas/filtros
app.get("/joyas/filtros", async (req, res) => {
  try {
    const { precio_min, precio_max, categoria, metal } = req.query;

    const joyas = await getJoyasFiltradas(
      Number(precio_min),
      Number(precio_max),
      categoria,
      metal
    )

    res.json(joyas);
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Ruta por defecto
app.use((req, res) => {
  res.status(404).send("Esta ruta no existe");
})

export default app
