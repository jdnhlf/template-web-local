import { Counter } from "@/components/counter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { appName } from "@/lib/app-name";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-3">
        <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
          {appName()}
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">
          A Next.js starter with browser-only storage
        </h1>
        <p className="text-muted-foreground text-lg">
          The counter below is the whole persistence pattern: read from
          IndexedDB after mount, write on every change, and keep the
          server-rendered HTML identical to the first client render.
        </p>
      </header>

      <Counter />

      <Card className="text-sm leading-6">
        <CardHeader>
          <CardTitle>Where the data lives</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground">
          <p>
            Everything you store here lives in this browser only. It is not
            synced to any server or device, and it disappears if you clear site
            data. Use Export JSON for a backup and Import JSON to load it back.
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
