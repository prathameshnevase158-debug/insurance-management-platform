import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Insurance Management Platform API",
      version: "1.0.0",
      description: "Backend API Documentation",
    },
    servers: [
  {
    url: "https://insurance-management-platform-d5bn.onrender.com",
    description: "Live Render Server",
  },
  {
    url: "http://localhost:5000",
    descripgit statustion: "Local Server",
  },
],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },

  // Scan all route files
  apis: ["./src/routes/*.js"],
};

const specs = swaggerJsdoc(options);

export { swaggerUi, specs };