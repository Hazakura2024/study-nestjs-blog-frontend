import Image from "next/image";
import styles from "./Home.module.css";
import { getAllPosts } from "./utils/api";
import { PostType } from "./utils/Types";
import Link from "next/link";

type Props = {
  posts: PostType[]
}

// export async function getStaticProps() {
//   const posts : PostType[] = await getAllPosts();

//   return {
//     props: {
//       posts,
//     },
//   }
// }

export default async function Home() {

  const posts: PostType[] = await getAllPosts();

  return (
    <div className={styles.container}>
      <h1>Nest.js Blog</h1>
      <ul className={styles.plotList}>
        {/* <li className={styles.post}>
          <h2 className={styles.title}>投稿のテンプレ</h2>
          <p className={styles.author}>By ゆう</p>
        </li> */}
        {posts.map((post) => (
          <Link key={post.id}  href={`/${post.id}`}>
            <li className={styles.post}>
              <h2 className={styles.title}>{post.title}</h2>
              <p className={styles.author}>{post.author}</p>
            </li>
          </Link>
        ))}

      </ul>
    </div>
  );
}
