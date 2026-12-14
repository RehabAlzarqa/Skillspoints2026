import React from "react";
import { GraduationCap, Users, Gift } from "lucide-react";
import StepCard, { StepCardProps } from "./step-card";

const featuresData: StepCardProps[] = [
  {
    icon: GraduationCap,
    title: "Learn new skills",
    description: "Explore short and practical micro-courses.",
  },
  {
    icon: Users,
    title: "Share knowledge",
    description: "Share your expertise with colleagues.",
  },
  {
    icon: Gift,
    title: "Earn rewards",
    description: "Collect points and earn rewards as you learn.",
  },
];

export const StepsSection: React.FC = () => {
  return (
    <section aria-label="Platform features" className="w-full my-8 sm:my-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {featuresData.map((feature) => (
          <StepCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  );
};

export default StepsSection;
