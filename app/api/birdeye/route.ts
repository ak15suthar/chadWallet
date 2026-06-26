import { NextRequest, NextResponse } from "next/server";
import {
  getTrendingTokens,
  getTokenOverview,
  getTrades,
  getTopHolders,
  searchTokens,
} from "@/lib/birdeye";
import {
  getMockTrendingTokens,
  getMockTokenOverview,
  getMockTrades,
  getMockTopHolders,
  searchMockTokens,
} from "@/lib/mock-data";

function shouldUseMockData(): boolean {
  return !process.env.BIRDEYE_API_KEY;
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const action = searchParams.get("action");

  try {
    switch (action) {
      case "trending": {
        const limit = Number(searchParams.get("limit") ?? 20);
        const tokens = shouldUseMockData()
          ? getMockTrendingTokens(limit)
          : await getTrendingTokens(limit);
        return NextResponse.json({ success: true, data: tokens });
      }
      case "overview": {
        const address = searchParams.get("address");
        if (!address) {
          return NextResponse.json(
            { success: false, message: "Address is required" },
            { status: 400 },
          );
        }
        const overview = shouldUseMockData()
          ? getMockTokenOverview(address)
          : await getTokenOverview(address);
        return NextResponse.json({ success: true, data: overview });
      }
      case "trades": {
        const address = searchParams.get("address");
        if (!address) {
          return NextResponse.json(
            { success: false, message: "Address is required" },
            { status: 400 },
          );
        }
        const limit = Number(searchParams.get("limit") ?? 50);
        const trades = shouldUseMockData()
          ? getMockTrades(address)
          : await getTrades(address, limit);
        return NextResponse.json({ success: true, data: trades });
      }
      case "holders": {
        const address = searchParams.get("address");
        if (!address) {
          return NextResponse.json(
            { success: false, message: "Address is required" },
            { status: 400 },
          );
        }
        const limit = Number(searchParams.get("limit") ?? 20);
        const holders = shouldUseMockData()
          ? getMockTopHolders(address)
          : await getTopHolders(address, limit);
        return NextResponse.json({ success: true, data: holders });
      }
      case "search": {
        const query = searchParams.get("q");
        if (!query) {
          return NextResponse.json(
            { success: false, message: "Query is required" },
            { status: 400 },
          );
        }
        const limit = Number(searchParams.get("limit") ?? 20);
        const tokens = shouldUseMockData()
          ? searchMockTokens(query).slice(0, limit)
          : await searchTokens(query, limit);
        return NextResponse.json({ success: true, data: tokens });
      }
      default:
        return NextResponse.json(
          { success: false, message: "Invalid action" },
          { status: 400 },
        );
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json(
      { success: false, message },
      { status: 500 },
    );
  }
}
