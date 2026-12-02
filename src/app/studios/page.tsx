import { Suspense } from "react";
import Explore from "./explore";

export default function StudiosPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-7xl px-4 py-10">
          <p className="text-neutral-500">Loading studios...</p>
        </main>
      }
    >
      <Explore />
    </Suspense>
  );
}
