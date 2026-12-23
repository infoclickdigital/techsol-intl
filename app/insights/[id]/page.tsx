import { redirect } from 'next/navigation';

export default async function InsightsArticleRedirect({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/blogs/${id}`);
}
