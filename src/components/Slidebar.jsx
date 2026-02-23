import { categories } from "../data/forumData"

export default function Sidebar() {
  return (
    <aside className="col-span-12 md:col-span-3">
      <div className="bg-white rounded-lg p-4 shadow">
        <h2 className="font-semibold mb-3">Categories</h2>
        <ul className="space-y-2 text-gray-700">
          {categories.map((cat, index) => (
            <li
              key={index}
              className="cursor-pointer hover:text-green-700"
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
