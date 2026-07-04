import { defineConfig } from "prisma/config";
import * as dotenv from "dotenv";

// 💡 මේකෙන් .env.local හෝ .env ෆයිල් එක අනිවාර්යයෙන්ම බලෙන්ම කියවනවා!
dotenv.config({ path: ".env.local" }); 
dotenv.config({ path: ".env" });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // .env එකේ තියෙන DIRECT_URL එක මෙතනට කෙලින්ම දෙනවා
    url: process.env.DIRECT_URL || process.env.DATABASE_URL, 
  },
});