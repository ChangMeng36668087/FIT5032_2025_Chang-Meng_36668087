/* eslint-env node */
const { onRequest } = require('firebase-functions/v2/https')
const { initializeApp } = require('firebase-admin/app')
const { getFirestore } = require('firebase-admin/firestore')
const cors = require('cors')({ origin: true })

initializeApp()

const db = getFirestore()
const region = 'us-central1'

const sendMethodNotAllowed = (response) => {
  response.set('Allow', 'GET')
  response.status(405).json({ error: 'Only GET requests are supported.' })
}

exports.countBooks = onRequest({ region }, (request, response) => {
  cors(request, response, async () => {
    if (request.method !== 'GET') {
      sendMethodNotAllowed(response)
      return
    }

    try {
      const snapshot = await db.collection('books').get()
      response.status(200).json({
        count: snapshot.size,
        collection: 'books',
        countedAt: new Date().toISOString()
      })
    } catch (error) {
      console.error('Error counting books:', error)
      response.status(500).json({ error: 'Unable to count books in Firestore.' })
    }
  })
})

const licencePrices = {
  academic: 1.5,
  commercial: 3.25
}

exports.bookDataMarketplace = onRequest({ region }, (request, response) => {
  cors(request, response, async () => {
    if (request.method !== 'GET') {
      sendMethodNotAllowed(response)
      return
    }

    const licence = request.query.licence === 'commercial' ? 'commercial' : 'academic'
    const requestedLimit = Number.parseInt(request.query.limit, 10)
    const recordLimit = Number.isInteger(requestedLimit)
      ? Math.min(Math.max(requestedLimit, 1), 25)
      : 10

    try {
      const snapshot = await db.collection('books').orderBy('isbn', 'asc').limit(recordLimit).get()
      const records = snapshot.docs.map((document) => {
        const book = document.data()
        return {
          isbn: Number(book.isbn),
          name: String(book.name ?? 'Untitled')
        }
      })

      const pricePerRecord = licencePrices[licence]
      const totalPrice = Number((records.length * pricePerRecord).toFixed(2))

      response.status(200).json({
        offer: {
          product: 'NoMash Library Catalogue Dataset',
          licence,
          currency: 'AUD',
          recordCount: records.length,
          pricePerRecord,
          totalPrice,
          generatedAt: new Date().toISOString()
        },
        preview: records.slice(0, 5),
        delivery: {
          format: 'JSON',
          fields: ['isbn', 'name'],
          privacy: 'The package contains book metadata only and no personal user data.'
        }
      })
    } catch (error) {
      console.error('Error preparing marketplace quote:', error)
      response.status(500).json({ error: 'Unable to prepare the Firestore data quote.' })
    }
  })
})
