
import type { ReactNode } from "react";

interface FeatureContainerProps {
  title: string;
  children: ReactNode;
}

export function FeatureContainer({ title, children }: FeatureContainerProps) {
  return (
    <section className="w-xl max-w-xl p-4 text-center h-48 shadow-2xl">
      <div>
        <h4>{title}</h4>
        <div>
          {children}
        </div>
      </div>
    </section>
  );
}
