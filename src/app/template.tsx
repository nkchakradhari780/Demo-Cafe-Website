"use client";

import React from "react";
import PageWrapper from "@/components/PageWrapper";

export default function Template({ children }: { children: React.ReactNode }) {
  return <PageWrapper>{children}</PageWrapper>;
}
