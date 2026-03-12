import * as dotenv from "dotenv"
dotenv.config()

export const PORT = process.env.port as string ?? 3000;
export const DATABASE_URL = process.env.DATABASE_URL ?? "";