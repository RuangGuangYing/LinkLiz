import { Suspense } from "react";
import {
  BioPageSkeleton,
  BioPublicView,
} from "@/components/bio/BioPublicView";

async function BioRouteContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BioPublicView slug={slug} />;
}

export default function CreatorBioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<BioPageSkeleton />}>
      <BioRouteContent params={params} />
    </Suspense>
  );
}
