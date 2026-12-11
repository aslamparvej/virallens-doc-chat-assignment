import type { ReactNode } from "react";
import AuthLayout from "@/components/auth/AuthLayout";
import GuestGuard from "@/components/auth/GuestGuard";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <GuestGuard>
      <AuthLayout>{children}</AuthLayout>
    </GuestGuard>
  );
}