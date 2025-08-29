export async function generateStaticParams() {
  return [
    {
      articleId: "1",
    },
    {
      articleId: "2",
    },
    {
      articleId: "3",
    },
  ];
}

interface Props {
  params: Promise<{ articleId: string }>;
}

export default async function ArticleInfo({ params }: Props) {
  const { articleId } = await params;

  return (
    <div>
      <div className="px-4 border-2 border-amber-600">
        <h1 className="text-4xl font-semibold mb-5">
          Article ID - {articleId}
          <p className="text-red-600 text-semibold text-3xl">
            Rendered at - {new Date().toLocaleDateString()}
            {new Date().toLocaleString()}
          </p>
        </h1>
      </div>
    </div>
  );
}
