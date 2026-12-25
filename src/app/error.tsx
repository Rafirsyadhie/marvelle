"use client";

import { useEffect } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { Button, ButtonLink } from "@/components/ui/button";
import { images } from "@/data/images";

/** Shown when a page fails while it is being drawn. Header and footer stay in place. */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageHero
      title="Something came loose"
      text="This page did not load properly. Trying again usually helps."
      photo={images.jungle}
    >
      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="light" onClick={() => retry()}>
          Try again
        </Button>
        <ButtonLink href="/" variant="outline-light">
          Back to the homepage
        </ButtonLink>
      </div>
    </PageHero>
  );
}
