"use client";

import { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="h-screen bg-primary overflow-hidden">
      <div className="overflow-y-auto h-full">{children}</div>
    </div>
  );
};

export default layout;
