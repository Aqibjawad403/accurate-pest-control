"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LegacyServiceRedirect({
  serviceIndex,
}: {
  serviceIndex: number;
}) {
  const router = useRouter();

  useEffect(() => {
    router.replace(`/services?service=${serviceIndex}`);
  }, [router, serviceIndex]);

  return null;
}
