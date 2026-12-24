import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger';
import authRoutes from "./routes/auth.routes";
import errorMiddleware  from "./middlewares/error.middleware";
import userRoutes from "./routes/user.routes";
import studentRoutes from "./routes/student.roues";
import publicRoutes from "./routes/public.routes";
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Register authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/user",userRoutes);
app.use("/api/public",publicRoutes);
app.use("/api/student",studentRoutes);

//error
app.use(errorMiddleware);
// // Test route
// app.get('/', (req, res) => {
//   res.send('School Management API is running');
// });

export default app;