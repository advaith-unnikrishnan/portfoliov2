import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

const postsDirectory = path.join(process.cwd(), 'posts')

export function getSortedPostsData() {
  const fileNames = fs.readdirSync(postsDirectory)
  const allPostsData = fileNames.map(fileName => {
    const id = fileName.replace(/\.md$/, '')
    const fullPath = path.join(postsDirectory, fileName)
    const fileContents = fs.readFileSync(fullPath, 'utf8')

    try {
      const matterResult = matter(fileContents)

      return {
        id,
        ...matterResult.data
      }
    } catch (error) {
      console.error(`Error parsing frontmatter in ${fileName}:`, error)
      return {
        id,
        title: 'Error loading post',
        date: 'Unknown date',
        tags: [],
        excerpt: 'There was an error loading this post.'
      }
    }
  })

  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1
    } else {
      return -1
    }
  })
}

export async function getPostData(id) {
  const fullPath = path.join(postsDirectory, `${id}.md`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const matterResult = matter(fileContents)
  const minutes = Math.max(1, Math.round(matterResult.content.split(/\s+/).length / 220))
  const processedContent = await remark()
    .use(html)
    .process(matterResult.content)
  const contentHtml = processedContent.toString()

  return {
    id,
    contentHtml,
    minutes,
    ...matterResult.data
  }
}

