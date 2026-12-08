import { PrismaClient } from "@prisma/client";
import { Pool, neonConfig } from "@neondatabase/serverless";
import { PrismaNeon } from "@prisma/adapter-neon";
import ws from "ws";

neonConfig.webSocketConstructor = ws;

function sanitizeNeonPoolUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    // @neondatabase/serverless WebSocket Pool stalls/fails on SCRAM channel_binding=require
    parsed.searchParams.delete("channel_binding");
    parsed.searchParams.delete("connect_timeout");
    return parsed.toString();
  } catch {
    return rawUrl;
  }
}

const prismaClientSingleton = () => {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    return new PrismaClient();
  }
  const pool = new Pool({
    connectionString: sanitizeNeonPoolUrl(connectionString),
    max: 1,
    connectionTimeoutMillis: 15000,
    idleTimeoutMillis: 30000,
  });
  pool.on("error", (err) => {
    console.error("Neon pool error:", err);
  });
  const adapter = new PrismaNeon(pool);
  return new PrismaClient({ adapter });
};

declare global {
  var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>;
}

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

export default prisma;

if (process.env.NODE_ENV !== "production") globalThis.prismaGlobal = prisma;
