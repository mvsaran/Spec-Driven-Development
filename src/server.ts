import express, { Request, Response } from 'express';

const app = express();
app.use(express.json());

// In-memory datastore for demonstration
const books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin' }
];
let nextId = 2;

// AC1: GET /api/books returns 200 with an array of books
app.get('/api/books', (req: Request, res: Response) => {
  res.status(200).json(books);
});

// POST /api/books
app.post('/api/books', (req: Request, res: Response) => {
  const { title, author } = req.body;

  // AC2: POST with missing fields -> 400
  if (!title || !author) {
    return res.status(400).json({ error: 'Title and author are required' });
  }

  const newBook = {
    id: nextId++,
    title,
    author
  };

  books.push(newBook);
  
  // AC3: POST with valid body -> 201 + book
  res.status(201).json(newBook);
});

const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`\n✅ Server running on http://localhost:${PORT}`);
    console.log(`📋 Spec:   openapi.yaml`);
    console.log(`🧪 Tests:  tests/books.spec.ts`);
    console.log(`💻 Source: src/server.ts\n`);
  });
}

export default app;
