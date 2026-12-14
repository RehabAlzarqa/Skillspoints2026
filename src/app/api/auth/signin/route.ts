// Question:
// what we will doing ?
// we want to login a user
// what we need to login ?
// we need a user info email/pass
//how we will get them?
// we will get them for the body

import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

//STEPS
//write the controller funcation
//collect the info form body
//check the info that we need to login if it is exist
//validation if the info  of the user existe or no
//return the secces msg

//write the controller funcation
export async function POST(request: NextRequest) {
  //collect the info form body
  try {
    const body = await request.json();
    //extract the user info from the body
    const { email, password } = body;
    //check the info that we need to login if it is exist
    if (!email || !password) {
      return NextResponse.json(
        { msg: "All fields are required" },
        { status: 400 },
      );
    }
    // check the user if it is existe
    const userExistes = await prisma.user.findUnique({
      where: { email },
    });

    //validation if the info  of the user existe or no

    if (!userExistes) {
      return NextResponse.json({ msg: "Invalid credentials" }, { status: 401 });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      userExistes.password,
    );

    if (!isPasswordCorrect) {
      return NextResponse.json({ msg: "Invalid credentials" }, { status: 401 });
    }
    const JWT_SECRET = process.env.JWT_SECRET;
    if (!JWT_SECRET) {
      return NextResponse.json(
        { msg: "Server configuration error" },
        { status: 500 },
      );
    }
    //sign() from NPM recive 3 arguments Payload , Secret, Options is a function that will create a token for the user
    const token = jwt.sign({ userId: userExistes.idUser }, JWT_SECRET, {
      expiresIn: "1h",
    });
    const tokenExpiry = new Date(Date.now() + 60 * 60 * 1000);
    await prisma.token.upsert({
      where: { userId: userExistes.idUser },
      update: { token: token, expiresAt: tokenExpiry },
      create: {
        userId: userExistes.idUser,
        token: token,
        expiresAt: tokenExpiry,
      },
    });

    const response = NextResponse.json({ msg: "Login successful" });
    response.cookies.set("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60, // 1 hour in seconde
    });
    return response;
  } catch (error) {
      console.error("Signin error:", error);

    return NextResponse.json(
      { msg: "An error occurred during login" },
      { status: 500 },
    );
  }
}
