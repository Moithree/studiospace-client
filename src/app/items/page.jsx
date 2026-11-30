import { Suspense } from "react";
import ItemDetailsClient from "@/components/ItemDetailsClient";

export default async function ItemDetailsPage({ params }) {
  const { id } = await params;

  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto p-8">Loading details...</div>}>
      <ItemDetailsClient id={id} />
    </Suspense>
  );
}