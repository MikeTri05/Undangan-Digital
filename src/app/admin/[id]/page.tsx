import EditForm from "./edit-form";

export const instant = false;

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <EditForm id={id} />;
}