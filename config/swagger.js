import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
        title: "Library Management System API",
        version: "1.0.0",
        description: "API documentation for the Library Management System",
        },
    },
    apis: ["./routes/*.js"],
};

const spec = swaggerJSDoc(options);

export { swaggerUi, spec };