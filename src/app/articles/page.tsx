import Link from "next/link";

export default function ArticlesPage() {
  return (
    <div className="px-6 ">
      <h1>Article Page</h1>
      <ul>
        <li>
          <Link href={"/articles/1"}>Article 1</Link>
        </li>
        <li>
          <Link href={"/articles/1"}>Article 2</Link>
        </li>
        <li>
          <Link href={"/articles/1"}>Article 3</Link>
        </li>
      </ul>
    </div>
  );
}
