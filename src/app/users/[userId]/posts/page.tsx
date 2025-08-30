import { posts } from "../../../../data";

interface Props {
  params: { id: string };
}

export const dynamicParams = true;

export default function UserPostsPage({ params }: Props) {
  const userPosts = posts.filter((p) => p.userId === params.id);

  if (!userPosts.length) {
    return <div>No posts found for user {params.id}</div>;
  }

  return (
    <div>
      <h1>Posts of User {params.id}</h1>
      <ul>
        {userPosts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}
