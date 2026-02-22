import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container mx-auto flex max-w-screen-xl flex-col items-center justify-center px-4 py-32 text-center">
      <h1 className="text-7xl font-bold">404</h1>
      <p className="mt-4 text-xl text-muted-foreground">
        페이지를 찾을 수 없습니다.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">홈으로 돌아가기</Link>
      </Button>
    </div>
  );
}
