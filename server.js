import app from "./src/app.js"

const PORT = 3000

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
  console.log(`Consulta predeterminada http://localhost:${PORT}/joyas?limits=3&page=2&order_by=stock_ASC`)
  console.log(`Filtros predeterminados http://localhost:${PORT}/joyas/filtros?precio_min=25000&precio_max=30000&categoria=aros&metal=plata`)
})
