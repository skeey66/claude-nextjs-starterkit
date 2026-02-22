import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Code2, Palette, Blocks, Zap } from "lucide-react";

const techStacks = [
  {
    icon: Zap,
    title: "Next.js 15",
    description: "App Router 기반의 풀스택 React 프레임워크",
  },
  {
    icon: Code2,
    title: "TypeScript",
    description: "타입 안전성을 갖춘 JavaScript 슈퍼셋",
  },
  {
    icon: Palette,
    title: "TailwindCSS v4",
    description: "유틸리티 우선 CSS 프레임워크",
  },
  {
    icon: Blocks,
    title: "shadcn/ui",
    description: "재사용 가능한 UI 컴포넌트 라이브러리",
  },
];

export default function Home() {
  return (
    <div className="container mx-auto max-w-screen-xl px-4 py-16">
      <section className="flex flex-col items-center gap-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Next.js Starterkit
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          빠르게 웹 개발을 시작할 수 있는 스타터킷입니다.
          <br />
          아래 기술 스택으로 구성되어 있습니다.
        </p>
        <div className="flex gap-3">
          <Button asChild>
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
            >
              문서 보기
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </Button>
        </div>
      </section>

      <section className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {techStacks.map((stack) => (
          <Card key={stack.title}>
            <CardHeader>
              <stack.icon className="mb-2 h-8 w-8 text-primary" />
              <CardTitle>{stack.title}</CardTitle>
              <CardDescription>{stack.description}</CardDescription>
            </CardHeader>
            <CardContent />
          </Card>
        ))}
      </section>
    </div>
  );
}
