import authorsSource from '@/assets/json/authors.json'

const authors = authorsSource.map((author) => ({
  ...author,
  famousWorks: author.famousWorks.map((book) => ({ ...book }))
}))

const allBooks = authors.flatMap((author) =>
  author.famousWorks.map((book, index) => ({
    id: `${author.id}-${index + 1}`,
    title: book.title,
    year: book.year,
    author: author.name,
    authorId: author.id,
    genres: [...author.genres]
  }))
)

export const getAuthorStatisticsResponse = () => ({
  success: true,
  data: {
    authorsCount: authors.length,
    totalBooks: allBooks.length,
    authors: authors.map((author) => ({
      name: author.name,
      bookCount: author.famousWorks.length
    }))
  },
  timestamp: new Date().toISOString()
})

export const getAllBooksResponse = () => ({
  success: true,
  endpoint: 'GetAllBookAPI',
  data: {
    bookCount: allBooks.length,
    books: allBooks
  },
  timestamp: new Date().toISOString()
})
