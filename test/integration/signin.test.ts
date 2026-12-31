// @vitest-environment node
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { NextRequest } from "next/server";
import bcrypt from "bcrypt";
import prisma from "@/lib/prisma";
import { POST } from "@/app/api/auth/signin/route";


const laila = {
    email: "laila2026@exemple.com",
    password: "lila2026@lila2026@",

};

beforeAll(async () => {
    // 1. Hash Laila's password with bcrypt.
    const lailaHashedPassword = await bcrypt.hash(laila.password, 10)
    // 2. Save Laila in the database.
    const lailaSaveDb = await prisma.user.create({
        data: {
            email: laila.email,
            firstName: "laila",
            lastName: "Test",
            password: lailaHashedPassword
        }
    })
})

afterAll(async() => {
    // 7. Delete only Laila from the database.
    const lailaDelDb = await prisma.user.delete({
        where:{email:laila.email}
    })
} )