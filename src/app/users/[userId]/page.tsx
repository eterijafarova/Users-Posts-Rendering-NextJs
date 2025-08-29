import { users } from "../../../../data";

export async function generateStaticParams() {
  return users.slice(0, 5).map((u) => ({ userId: u.id }));
}

interface Props {
  params: { userId: string };
}

export async function UsersPage({ params }: Props) {
  const { userId } = await params;
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return <div>User is not exist</div>;
  }

  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
      <p className="text-red-600 text-semibold text-3xl">
        Rendered at - {new Date().toLocaleDateString()}
        {new Date().toLocaleString()}
      </p>
    </div>
  );
}
