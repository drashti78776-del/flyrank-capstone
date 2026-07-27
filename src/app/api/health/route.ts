import { NextResponse } from "next/server";

export async function GET() {
  // Simulated server diagnostics response
  const healthData = {
    status: "healthy",
    timestamp: Date.now(),
    environment: process.env.NEXT_PUBLIC_APP_ENV || "development",
    uptime: "72h 45m 12s",
    api: {
      status: "online",
      version: "v0.5.0",
      latencyMs: 14,
    },
    services: {
      database: "connected",
      modelProvider: "active",
      redisCache: "97.4% hit-rate",
      vectorDb: "operational",
    },
    systemMetrics: {
      cpuUsage: "12.4%",
      memoryUsage: "41.8%",
      activeConnections: 148,
    }
  };

  // Return json response with Cache-Control set to no-store for real-time fetch checking
  return NextResponse.json(healthData, {
    status: 200,
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
