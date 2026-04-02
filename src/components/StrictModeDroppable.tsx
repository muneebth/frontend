"use client";

import { useEffect, useState } from "react";

export default function StrictModeDroppable({
  children,
}: {
  children: () => React.ReactNode;
}) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const animation = requestAnimationFrame(() => setEnabled(true));
    return () => cancelAnimationFrame(animation);
  }, []);

  if (!enabled) return null;
  return <>{children()}</>;
}
