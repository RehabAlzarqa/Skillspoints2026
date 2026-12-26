import Btn from "@/components/btn";
import { getSession } from "@/lib/session";
import Image from "next/image";
import { redirect } from "next/navigation";

import React from "react";

export default async function DashboardPage() {
  // 1. Ask getSession() who the user is
  const user = await getSession()
  // 2. No user → go to the signin page

  if (!user)
    redirect("/signin")
  const courses = [
    {
      id: 1,
      title: "Testing Basics",
      description: "Learn how to test a web application step by step.",
    },
    {
      id: 2,
      title: "Excel Intermediate",
      description: "Use formulas and tables to work faster in Excel.",
    },
    {
      id: 3,
      title: "CMS Beginner",
      description: "Discover how to create and publish content with a CMS.",
    },
  ];
  return (
    <div>
      {/* This is a placeholder */}
      <header className="flex items-center justify-between bg-white px-12 py-6">
        <Image
          src="/images/Logo.png"
          alt="SkillsPoints"
          width={200}
          height={100}
          className="h-17 w-auto"
        />

        <div className="flex items-center gap-4 rounded-2xl bg-gray-100 px-4 py-2">
          <Image
            src="/images/persona-karim.png"
            alt="User"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full"
          />
          <p className="font-medium">{user.firstName}</p>
          <button className="text-gray-500 hover:text-gray-900">Log out</button>
        </div>
      </header>{" "}
      <main className="bg-[#F7FAFF] px-12 py-10 w-full min-h-screen">
        <section className="flex flex-col gap-6 lg:flex-row lg:justify-between lg:items-start">
          {" "}
          {/* Left: welcome text */}
          <div>
            <h1 className="text-5xl font-bold">Hi {user.firstName} 👋</h1>
            <p className="mt-6 text-xl text-gray-600">
              Keep learning, share your knowledge, and earn rewards.
            </p>
          </div>
          {/* Right: action buttons */}
          <div className="flex flex-wrap gap-4">
            <Btn variant="yellow">My points</Btn>
            <Btn variant="orange">Rewards</Btn>
            <Btn variant="primary">Create a course</Btn>
          </div>
        </section>
        <section className="mt-20 ">
          <h2 className="text-4xl bg-blue-300-">My micro courses</h2>{" "}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {" "}
            {courses.map((course) => (
              <div
                key={course.id}
                className="flex flex-col rounded-2xl border bg-white p-8"
              >
                <h3 className="text-xl font-bold">{course.title}</h3>
                <p className="text-gray-600 mt-4">{course.description}</p>
                <div className="flex flex-wrap gap-4">
                  {" "}
                  <Btn variant="outline" className="mt-4">
                    View Course
                  </Btn>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
