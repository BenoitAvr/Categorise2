// src/app/categories/[slug]/layout.tsx
import Link from "next/link";
import { ReactNode } from "react";

export default async function CategoryLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <>{children}</>
  );
}