import { posts } from "../data/forumData"
import PostCard from "./PostCard"
import { posts } from "../data/forumData"
import PostCard from "./PostCard"

export default function PostList() {
  return (
    <main className="col-span-12 md:col-span-9 space-y-4">
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </main>
  )
}

