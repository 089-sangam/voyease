import { useState } from 'react'
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import { BLOGS } from '../data/blogs'
import './Blogs.css'

type Category = 'All' | 'Travel Guide' | 'Destination Insights' | 'AI Travel Tips'

export default function Blogs() {
  const [filter, setFilter] = useState<Category>('All')

  const filtered = filter === 'All'
    ? BLOGS
    : BLOGS.filter((b) => b.category === filter)

  return (
    <>
      <SEO
        title="Travel Blog"
        path="/blogs"
        description="Travel guides, destination insights, and AI travel tips from the VOYEASE team. Plan smarter with expert advice."
      />
      <div className="blogs-page">
        <div className="page-hero">
          <div className="container">
            <h1>Travel Blog</h1>
            <p>Guides, destination insights, and AI travel tips to inspire your next journey</p>
          </div>
        </div>

        <section className="section">
          <div className="container">
            <div className="blog-filters">
              {(['All', 'Travel Guide', 'Destination Insights', 'AI Travel Tips'] as Category[]).map((c) => (
                <button
                  key={c}
                  className={`filter-tab ${filter === c ? 'active' : ''}`}
                  onClick={() => setFilter(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="blogs-grid">
              {filtered.map((blog, i) => (
                <motion.article
                  key={blog.id}
                  className="blog-card card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="blog-image">
                    <img src={blog.image} alt={blog.title} loading="lazy" width={400} height={220} />
                    <span className="blog-category">{blog.category}</span>
                  </div>
                  <div className="blog-body">
                    <div className="blog-meta">
                      <span>{blog.date}</span>
                      <span>{blog.readTime}</span>
                    </div>
                    <h2>{blog.title}</h2>
                    <p>{blog.excerpt}</p>
                    <span className="blog-author">By {blog.author}</span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
