export default function PostCard({ post }) {

  // जर post नसेल तर काहीच दाखवू नको (error टाळण्यासाठी)
  if (!post) return null

  return (
    <div className="bg-white rounded-lg p-4 shadow">
      <div className="flex justify-between text-sm text-green-700 font-medium">
        <span>{post.category}</span>
        <span className="text-gray-400">{post.date}</span>
      </div>

      <h3 className="text-lg font-semibold mt-1">
        {post.title}
      </h3>

      <p className="text-gray-600 mt-2">
        {post.content}
      </p>

      <div className="flex justify-between mt-4 text-sm text-gray-500">
        <span>पोस्ट करणारे: {post.author}</span>
        <div className="flex gap-4">
          <span>👍 {post.likes}</span>
          <span>💬 {post.replies}</span>
        </div>
      </div>
    </div>
  )
}


