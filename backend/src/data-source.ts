import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entities/User";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432"),
    username: process.env.DB_USER || "user",
    password: process.env.DB_PASSWORD || "password",
    database: process.env.DB_NAME || "cdc_survey_db",
    synchronize: process.env.NODE_ENV === "development", // Only in development
    logging: process.env.NODE_ENV === "development",
    entities: [User],
    migrations: ["src/migrations/*.ts"],
    subscribers: [],
});
