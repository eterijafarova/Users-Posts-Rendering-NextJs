import Link from "next/link";

export default function UsersPage() {
  return (
    <div className="px-6 ">
      <h1>Users Page</h1>
      <ul>
        <li>
          <Link href={"/users/1"}>User 1</Link>
        </li>
        <li>
          <Link href={"/articles/1"}>User 2</Link>
        </li>
        <li>
          <Link href={"/articles/1"}>User 3</Link>
        </li>
      </ul>
    </div>
  );
}
