"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="container mx-auto flex max-w-screen-xl flex-col items-center justify-center px-4 py-32 text-center">
      <h1 className="text-4xl font-bold">오류가 발생했습니다</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        예상치 못한 오류가 발생했습니다. 다시 시도해 주세요.
      </p>
      <Button onClick={reset} className="mt-8">
        다시 시도
      </Button>
    </div>
  );
}
