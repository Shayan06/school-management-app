import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',

    info: {
      title: 'School Management API',
      version: '1.0.0',
      description: 'REST API documentation for School Management System',
    },

    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development server',
      },
    ],
  },

  apis: ['./src/routes/*.ts'],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;