import Btn from "@/components/btn";
import Image from "next/image";

import React from "react";

export default function DashboardPage() {
  return (
    <div>
      {/* This is a placeholder */}
      <header className="flex justify-between bg-white p-4">
        <Image
          src="/images/Logo.png"
          alt="SkillsPoints"
          width={200}
          height={100}
          className="h-12 w-auto"
        />
        <div className="bg-gray-100 rounded-2xl w-[250px]">
          <div className="p-4 flex justify-between items-center gap-[15px]">
            <Image
              src="/images/persona-karim.png"
              alt="User"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full"
            />
            <p>Karim </p>
            <button>logout</button>
          </div>
        </div>
      </header>
      <main className="bg-red-400 w-full h-screen">
        <p>Hi Karim</p>
        <p>My Micro courses</p>
      </main>
    </div>
  );
}
