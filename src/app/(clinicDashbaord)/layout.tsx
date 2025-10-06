import ClinicLayout from "@/components/shared/layout/admin-dashboard-layout/ClinicLayout";
import React from "react";
interface AdminLayoutProps {
  children: React.ReactNode;
}

const layout = ({ children }: AdminLayoutProps) => {
  return <ClinicLayout>{children}</ClinicLayout>;
};

export default layout;
