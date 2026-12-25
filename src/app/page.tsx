import { Emblem, Logo } from "@/components/brand/logo";
import { site } from "@/config/site";

export default function HomePage() {
  return (
    <main className="grid min-h-svh place-items-center text-forest">
      <div className="text-center">
        <Emblem className="mx-auto h-16" />
        <Logo className="mx-auto mt-6 h-12" />
        <h1 className="display-card mt-8">{site.tagline}</h1>
      </div>
    </main>
  );
}
