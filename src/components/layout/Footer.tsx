export default function Footer() {
  return (
    <footer className="border-t border-border/40 py-6">
      <div className="container mx-auto flex max-w-screen-xl items-center justify-center px-4">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Next.js Starterkit. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
