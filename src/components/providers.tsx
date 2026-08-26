"use client";

import { MotionConfig } from "framer-motion";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";

export function Providers({
  children,
  messages,
  locale,
}: {
  children: ReactNode;
  messages: Record<string, unknown>;
  locale: string;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <NextIntlClientProvider
        locale={locale}
        messages={messages}
        timeZone="Asia/Jakarta"
      >
        {children}
      </NextIntlClientProvider>
    </MotionConfig>
  );
}
