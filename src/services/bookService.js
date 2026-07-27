import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit as limitResults,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where
} from 'firebase/firestore'
import { db, firebaseConfigured } from '@/Firebase/init'
import { currentFirebaseUser } from '@/services/firebaseAuth'

const requireDatabase = () => {
  if (!firebaseConfigured || !db) {
    throw new Error('Firebase is not configured. Add your project values to .env.local.')
  }
}

const normaliseBook = ({ isbn, name }) => {
  const isbnNumber = Number(isbn)
  const cleanName = name.trim()

  if (!Number.isInteger(isbnNumber) || isbnNumber <= 0) {
    throw new Error('ISBN must be a positive whole number.')
  }

  if (cleanName.length < 2 || cleanName.length > 120) {
    throw new Error('Book name must contain between 2 and 120 characters.')
  }

  return { isbn: isbnNumber, name: cleanName }
}

export const addBookRecord = async (book) => {
  requireDatabase()
  const cleanBook = normaliseBook(book)

  const documentReference = await addDoc(collection(db, 'books'), {
    ...cleanBook,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    createdBy: currentFirebaseUser.value?.uid ?? null
  })

  return { id: documentReference.id, ...cleanBook }
}

export const fetchBookRecords = async ({
  minimumIsbn = 1000,
  direction = 'asc',
  maximumResults = 5
} = {}) => {
  requireDatabase()

  const minimum = Number(minimumIsbn)
  const resultLimit = Number(maximumResults)
  const sortDirection = direction === 'desc' ? 'desc' : 'asc'

  if (!Number.isFinite(minimum)) throw new Error('Minimum ISBN must be a number.')
  if (!Number.isInteger(resultLimit) || resultLimit < 1 || resultLimit > 20) {
    throw new Error('Result limit must be between 1 and 20.')
  }

  const booksQuery = query(
    collection(db, 'books'),
    where('isbn', '>', minimum),
    orderBy('isbn', sortDirection),
    limitResults(resultLimit)
  )

  const snapshot = await getDocs(booksQuery)
  return snapshot.docs.map((bookDocument) => ({
    id: bookDocument.id,
    ...bookDocument.data()
  }))
}

export const updateBookRecord = async (bookId, book) => {
  requireDatabase()
  const cleanBook = normaliseBook(book)

  await updateDoc(doc(db, 'books', bookId), {
    ...cleanBook,
    updatedAt: serverTimestamp()
  })

  return { id: bookId, ...cleanBook }
}

export const deleteBookRecord = async (bookId) => {
  requireDatabase()
  await deleteDoc(doc(db, 'books', bookId))
}

export const bookErrorMessage = (error) => {
  const messages = {
    'permission-denied':
      'Firestore denied this action. Sign in as a Librarian and publish firestore.rules.',
    unavailable: 'Firestore is temporarily unavailable. Check your network connection.',
    'failed-precondition':
      'Firestore needs an index for this query. Open the index link shown in the Console.'
  }

  return messages[error?.code] ?? error?.message ?? 'Firestore could not complete the request.'
}
