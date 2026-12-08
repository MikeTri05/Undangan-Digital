import Scanner from "./scanner";

export const instant = false;

export default async function CheckinPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <Scanner slug={slug} />;
}