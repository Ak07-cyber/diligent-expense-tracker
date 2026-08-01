const request = require('supertest');
const createApp = require('../src/app');
const store = require('../src/store');

describe('Expense Tracker API', () => {
  let app;

  beforeEach(() => {
    store.reset();
    app = createApp();
  });

  test('POST /api/expenses adds a new expense', async () => {
    const res = await request(app).post('/api/expenses').send({
      title: 'Lunch',
      amount: 12.5,
      category: 'Food',
      date: '2026-07-01',
    });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      title: 'Lunch',
      amount: 12.5,
      category: 'Food',
      date: '2026-07-01',
    });
    expect(res.body.id).toBeDefined();
  });

  test('POST /api/expenses rejects invalid input', async () => {
    const res = await request(app).post('/api/expenses').send({
      title: '',
      amount: -5,
      category: '',
      date: 'not-a-date',
    });

    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  test('GET /api/expenses returns all expenses', async () => {
    await request(app)
      .post('/api/expenses')
      .send({ title: 'Lunch', amount: 12.5, category: 'Food', date: '2026-07-01' });
    await request(app)
      .post('/api/expenses')
      .send({ title: 'Bus', amount: 2, category: 'Transport', date: '2026-07-02' });

    const res = await request(app).get('/api/expenses');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
  });

  test('GET /api/expenses?category= filters by category, case-insensitively', async () => {
    await request(app)
      .post('/api/expenses')
      .send({ title: 'Lunch', amount: 12.5, category: 'Food', date: '2026-07-01' });
    await request(app)
      .post('/api/expenses')
      .send({ title: 'Bus', amount: 2, category: 'Transport', date: '2026-07-02' });

    const res = await request(app).get('/api/expenses?category=food');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].title).toBe('Lunch');
  });

  test('GET /api/expenses/total returns overall total and a breakdown by category', async () => {
    await request(app)
      .post('/api/expenses')
      .send({ title: 'Lunch', amount: 12.5, category: 'Food', date: '2026-07-01' });
    await request(app)
      .post('/api/expenses')
      .send({ title: 'Dinner', amount: 7.5, category: 'Food', date: '2026-07-02' });
    await request(app)
      .post('/api/expenses')
      .send({ title: 'Bus', amount: 2, category: 'Transport', date: '2026-07-03' });

    const res = await request(app).get('/api/expenses/total');

    expect(res.status).toBe(200);
    expect(res.body.total).toBe(22);
    expect(res.body.byCategory).toEqual({ Food: 20, Transport: 2 });
  });

  test('GET /api/expenses/total?category= returns the total for one category', async () => {
    await request(app)
      .post('/api/expenses')
      .send({ title: 'Lunch', amount: 12.5, category: 'Food', date: '2026-07-01' });

    const res = await request(app).get('/api/expenses/total?category=Food');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ category: 'Food', total: 12.5 });
  });

  test('DELETE /api/expenses/:id removes an expense', async () => {
    const created = await request(app)
      .post('/api/expenses')
      .send({ title: 'Lunch', amount: 12.5, category: 'Food', date: '2026-07-01' });

    const del = await request(app).delete(`/api/expenses/${created.body.id}`);
    expect(del.status).toBe(200);

    const list = await request(app).get('/api/expenses');
    expect(list.body).toHaveLength(0);
  });

  test('DELETE /api/expenses/:id returns 404 for an unknown id', async () => {
    const res = await request(app).delete('/api/expenses/does-not-exist');
    expect(res.status).toBe(404);
  });
});
