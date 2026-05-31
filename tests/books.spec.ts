import { test, expect } from '@playwright/test';

test.describe('Book Library API Tests (Spec-Driven)', () => {
  // Test 1: Based on GET /books in openapi.yaml
  test('AC1: GET /books returns 200 with a list of books', async ({ request }) => {
    const response = await request.get('/api/books');
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body = await response.json();
    // Spec says it returns an array
    expect(Array.isArray(body)).toBeTruthy();
  });

  // Test 2: Based on POST /books in openapi.yaml
  test('AC3: POST /books with valid body returns 201', async ({ request }) => {
    const newBook = {
      title: 'The Pragmatic Programmer',
      author: 'Andy Hunt and Dave Thomas'
    };

    const response = await request.post('/api/books', {
      data: newBook
    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201); // Defined in spec

    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body.title).toBe(newBook.title);
    expect(body.author).toBe(newBook.author);
  });

  // Test 3: Based on POST /books 400 Bad Request
  test('AC2: POST /books without required fields returns 400', async ({ request }) => {
    const invalidBook = {
      title: 'Missing Author'
    }; // Missing 'author'

    const response = await request.post('/api/books', {
      data: invalidBook
    });

    expect(response.status()).toBe(400); // Defined in spec
  });
});
