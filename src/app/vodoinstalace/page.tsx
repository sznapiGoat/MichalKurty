import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { ServicePageTemplate } from "@/components/site/service-page-template";

const service = getService("vodoinstalace")!;

export const metadata: Metadata = pageMetadata({
  title: service.title,
  description: service.description,
  path: "/vodoinstalace",
});

export default function Page() {
  if (!service) notFound();
  return <ServicePageTemplate service={service} />;
}
