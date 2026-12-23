import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger';
import authRoutes from "./routes/auth.routes";
import errorMiddleware  from "./middlewares/error.middleware";
import sessionMiddleware from "./middlewares/session.middleware";
import userRoutes from "./routes/user.routes";
// import cors from "cors";
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// // CORS configuration
// app.use(
//   cors({
//     origin: process.env.FRONTEND_URL,
//     credentials: true,
//   })
// );

// Session middleware (must run before routes)
app.use(sessionMiddleware);


// Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Register authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/user",userRoutes);

//error
app.use(errorMiddleware);
// // Test route
// app.get('/', (req, res) => {
//   res.send('School Management API is running');
// });

export default app;