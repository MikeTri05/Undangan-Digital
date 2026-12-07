import TamuPanel from "./tamu-panel";

export const instant = false;

export default async function TamuPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <TamuPanel id={id} />;
}