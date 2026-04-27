import express from "express"
import cors from "cors"
import helmet from "helmet"
import swaggerUi from "swagger-ui-express"
import { swaggerSpec } from "./config/swagger"
import routes from "./routes"
import { errorHandler, notFound } from "./middlewares/error.middleware"

const app = express()


app.use(helmet())
app.use(cors())
app.use(express.json({ limit: "10kb" }))
app.use(express.urlencoded({ extended: true }))

// Health check 
app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
  })
})


app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))


app.use("/api", routes)

app.use(notFound)
app.use(errorHandler)

export default app