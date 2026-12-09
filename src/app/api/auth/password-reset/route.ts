import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcrypt";

// Create the controller function.
// Read the reset token and new password from the request body.
// Validate the reset token and new password.
// Find the reset token in the database.
// Check that the reset token exists.
// Check that the reset token has not expired.
// Hash the new password.
// Update the user's password.
// Delete the reset token after it has been used.
// Return a success message.

//write the controller funcation

export async function POST(request: NextRequest) {
  //read the reset token and new password
  try {
    const body = await request.json();
    const resetToken =
      typeof body.resetToken === "string" ? body.resetToken.trim() : "";
    const newPassword =
      typeof body.newPassword === "string" ? body.newPassword : "";
    //read the reset token and new password
    // Check that both values exist.
    if (!resetToken || !newPassword || newPassword.length < 8) {
      return NextResponse.json(
        {
          error: true,
          msg: "A valid reset token and a password of at least 8 characters are required",
        },
        { status: 400 },
      );
    }
    // Check that both values exist.
    //Find the reset token in the database.
    const storedResetToken = await prisma.passwordResetToken.findUnique({
      where: { token: resetToken },
    });

    if (!storedResetToken) {
      return NextResponse.json(
        {
          error: true,
          msg: "Invalid or expired reset token",
        },
        { status: 400 },
      );
    }
    //Find the reset token in the database.
    // Check that the reset token has not expired.
    const tokenExpired = storedResetToken.expiresAt <= new Date();
    if (tokenExpired) {
      return NextResponse.json(
        {
          error: true,
          msg: "Reset token has expired",
        },
        { status: 400 },
      );
    }
    // Check that the reset token has not expired.

    // Hash the new password.
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    // Hash the new password.

    // Update the user's password.
    await prisma.user.update({
      where: { idUser: storedResetToken.userId },
      data: { password: hashedNewPassword },
    });
    // Update the user's password.
    // Delete the reset token after it has been used.
    await prisma.passwordResetToken.delete({
      where: {
        token: resetToken,
      },
    });

    // Delete the reset token after it has been used.
    return NextResponse.json(
      {
        msg: "Password reset successful.",
        error: false,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error in password reset:", error);
    return NextResponse.json(
      {
        error: true,
        msg: "Something went wrong. Please try again.",
      },
      { status: 500 },
    );
  }
}
//write the controller funcation
