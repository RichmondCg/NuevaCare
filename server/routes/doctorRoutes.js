const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

// GET /api/doctors
router.get('/', async (req, res, next) => {
  try {
    const { data, error } = await supabase.from('doctors').select('*').order('name');
    if (error) throw error;
    res.json({ doctors: data });
  } catch (error) {
    next(error);
  }
});

// POST /api/doctors
router.post('/', async (req, res, next) => {
  try {
    const { name, specialization, email, availability_schedule } = req.body;
    const { data, error } = await supabase
      .from('doctors')
      .insert([{ name, specialization, email, availability_schedule: availability_schedule || [] }])
      .select();

    if (error) throw error;
    res.json({ doctor: data[0] });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/doctors/:id
router.patch('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const { data, error } = await supabase
      .from('doctors')
      .update(updates)
      .eq('id', id)
      .select();

    if (error) throw error;
    res.json({ doctor: data[0] });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/doctors/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { error } = await supabase.from('doctors').delete().eq('id', id);
    if (error) throw error;
    res.json({ message: 'Doctor deleted successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
