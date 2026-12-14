import React from "react";
import type { LucideIcon } from "lucide-react";

export interface StepCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const StepCard: React.FC<StepCardProps> = ({
  icon: Icon,
  title,
  description,
}) => {
  return (
    <div className="h-full bg-white rounded-2xl border border-slate-100 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.06)] p-6 lg:p-7 flex flex-row md:flex-col lg:flex-row items-center md:items-start lg:items-center gap-4 sm:gap-5 transition-transform duration-200 hover:-translate-y-0.5">
      {/* Icon in a light brand-tinted box */}
      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#EEF5FD] border border-[#E1EDFA] flex items-center justify-center shrink-0">
        <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-[#3B82F6]" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1 tracking-tight">
          {title}
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default StepCard;
