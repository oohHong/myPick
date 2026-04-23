import { Router } from 'express';
import db from '../db.js';

const router = Router();

// ── destinations ──────────────────────────────────────────────

router.get('/destinations', (req, res) => {
  const rows = db.prepare('SELECT * FROM destinations ORDER BY created_at DESC').all();
  res.json(rows);
});

router.post('/destinations', (req, res) => {
  const { name, address, category, lat, lng, memo } = req.body;
  if (!name) return res.status(400).json({ error: 'name은 필수입니다.' });

  const { lastInsertRowid } = db
    .prepare('INSERT INTO destinations (name, address, category, lat, lng, memo) VALUES (?, ?, ?, ?, ?, ?)')
    .run(name, address ?? null, category ?? null, lat ?? null, lng ?? null, memo ?? null);

  const row = db.prepare('SELECT * FROM destinations WHERE id = ?').get(lastInsertRowid);
  res.status(201).json(row);
});

router.put('/destinations/:id', (req, res) => {
  const { name, address, category, lat, lng, memo } = req.body;
  const { changes } = db
    .prepare('UPDATE destinations SET name=?, address=?, category=?, lat=?, lng=?, memo=? WHERE id=?')
    .run(name, address ?? null, category ?? null, lat ?? null, lng ?? null, memo ?? null, req.params.id);

  if (!changes) return res.status(404).json({ error: '항목을 찾을 수 없습니다.' });
  res.json(db.prepare('SELECT * FROM destinations WHERE id = ?').get(req.params.id));
});

router.delete('/destinations/:id', (req, res) => {
  const { changes } = db.prepare('DELETE FROM destinations WHERE id = ?').run(req.params.id);
  if (!changes) return res.status(404).json({ error: '항목을 찾을 수 없습니다.' });
  res.json({ message: '삭제되었습니다.' });
});

// ── transit_bookmarks ─────────────────────────────────────────

router.get('/transit-bookmarks', (req, res) => {
  const rows = db.prepare('SELECT * FROM transit_bookmarks ORDER BY created_at DESC').all();
  res.json(rows);
});

router.post('/transit-bookmarks', (req, res) => {
  const { name, origin, destination, origin_lat, origin_lng, dest_lat, dest_lng, memo } = req.body;
  if (!name || !origin || !destination)
    return res.status(400).json({ error: 'name, origin, destination은 필수입니다.' });

  const { lastInsertRowid } = db
    .prepare(`INSERT INTO transit_bookmarks
        (name, origin, destination, origin_lat, origin_lng, dest_lat, dest_lng, memo)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(name, origin, destination, origin_lat ?? null, origin_lng ?? null, dest_lat ?? null, dest_lng ?? null, memo ?? null);

  const row = db.prepare('SELECT * FROM transit_bookmarks WHERE id = ?').get(lastInsertRowid);
  res.status(201).json(row);
});

router.put('/transit-bookmarks/:id', (req, res) => {
  const { name, origin, destination, origin_lat, origin_lng, dest_lat, dest_lng, memo } = req.body;
  const { changes } = db
    .prepare(`UPDATE transit_bookmarks
        SET name=?, origin=?, destination=?, origin_lat=?, origin_lng=?, dest_lat=?, dest_lng=?, memo=?
        WHERE id=?`)
    .run(name, origin, destination, origin_lat ?? null, origin_lng ?? null, dest_lat ?? null, dest_lng ?? null, memo ?? null, req.params.id);

  if (!changes) return res.status(404).json({ error: '항목을 찾을 수 없습니다.' });
  res.json(db.prepare('SELECT * FROM transit_bookmarks WHERE id = ?').get(req.params.id));
});

router.delete('/transit-bookmarks/:id', (req, res) => {
  const { changes } = db.prepare('DELETE FROM transit_bookmarks WHERE id = ?').run(req.params.id);
  if (!changes) return res.status(404).json({ error: '항목을 찾을 수 없습니다.' });
  res.json({ message: '삭제되었습니다.' });
});

export default router;
