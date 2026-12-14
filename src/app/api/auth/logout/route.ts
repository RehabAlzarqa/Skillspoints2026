import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
// 1. Read the token from the cookie

// 2. If there is a token, delete it from the Token table

// 3. Prepare the response

// 4. Delete the cookie from the browser

// 5. Return the response

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get("token")?.value;
    // 2. If there is a token, delete it from the Token table
    if (token) {
      await prisma.token.deleteMany({
        where: { token },
      });
    }
    // 2. If there is a token, delete it from the Token table
    // 3. Prepare the response
    const response = NextResponse.json(
      { msg: "Logged out successfully", error: false },
      { status: 200 },
    );
    // 3. Prepare the response

    // 4. Delete the cookie from the browser
    response.cookies.delete("token");
    // 4. Delete the cookie from the browser
    return response;
  } catch (error) {
    console.error("Logout error:", error);
    return NextResponse.json(
      { msg: "Logout failed", error: true },
      { status: 500 },
    );
  }
}
