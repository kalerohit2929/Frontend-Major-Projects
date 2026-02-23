import { useState, useEffect } from "react"

import Navbar from "../components/Navbar"
import PostCard from "../components/PostCard"
import { posts as initialPosts } from "../data/forumData"

export default function Forum() {
 const [posts, setPosts] = useState(() => {
  const savedPosts = localStorage.getItem("forumPosts")
  return savedPosts ? JSON.parse(savedPosts) : initialPosts
})

  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [category, setCategory] = useState("")
  const [search, setSearch] = useState("")
  const [errors, setErrors] = useState({})

  useEffect(() => {
  localStorage.setItem("forumPosts", JSON.stringify(posts))
}, [posts])

  // 📝 Form Validation
  const validateForm = () => {
    const newErrors = {}
    if (!title.trim()) newErrors.title = "शीर्षक आवश्यक आहे"
    if (!content.trim()) newErrors.content = "सामग्री आवश्यक आहे"
    if (!category.trim()) newErrors.category = "कॅटेगरी निवडा"
    return newErrors
  }

  // 📝 Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateForm()

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }


    const newPost = {
      id: Date.now(),
      title,
      content,
      category,
      author: "आपण",
      likes: 0,
      replies: 0,
      date: new Date().toLocaleDateString("mr-IN")
    }

    setPosts((prevPosts) => [newPost, ...prevPosts]) // ✅ changed
    setTitle("")
    setContent("")
    setCategory("")
    setSearch("") // optional but recommended
    setErrors({})

    console.log("Form Submitted")
    console.log("New Post:", newPost)
  }



  // 📝 Filter posts based on search
  const filteredPosts = posts.filter((p) => {
    if (!search.trim()) return true

    return (
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.content.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
    )
  })


  return (
    <div className="min-h-screen bg-gray-100">
      {/* <Navbar /> */}

      <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">

        {/* 🔍 Search */}
        <input
          type="text"
          placeholder="पोस्ट शोधा..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 rounded border border-gray-300"
        />

        {/* 📝 Create Post Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 rounded shadow space-y-3"
        >
          <h2 className="text-lg font-semibold">नवीन पोस्ट तयार करा</h2>

          <input
            type="text"
            placeholder="शीर्षक"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 border rounded"
          />
          {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}

          <textarea
            placeholder="सामग्री"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-2 border rounded"
          />
          {errors.content && <p className="text-red-500 text-sm">{errors.content}</p>}

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="">-- कॅटेगरी निवडा --</option>
            <option value="सूचना">सूचना</option>
            <option value="स्थानिक समस्या">स्थानिक समस्या</option>
            <option value="कार्यक्रम">कार्यक्रम</option>
            <option value="नोकरी व सेवा">नोकरी व सेवा</option>
          </select>
          {errors.category && <p className="text-red-500 text-sm">{errors.category}</p>}

          <button
            type="submit"
            className="bg-green-700 text-white px-4 py-1 rounded"
          >
            पोस्ट तयार करा
          </button>
        </form>

        {/* 📰 Post List */}
        <div className="space-y-4">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => <PostCard key={post.id} post={post} />)
          ) : (
            <p className="text-gray-500">कोणतीही पोस्ट सापडली नाही</p>
          )}
        </div>
      </div>
    </div>
  )
}

