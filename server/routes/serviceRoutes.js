const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

// GET /api/services
router.get('/', async (req, res, next) => {
  try {
    const { data, error } = await supabase.from('services').select('*').order('name');
    if (error) throw error;
    res.json({ services: data });
  } catch (error) {
    next(error);
  }
});

// POST /api/services
router.post('/', async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const { data, error } = await supabase
      .from('services')
      .insert([{ name, description }])
      .select();

    if (error) throw error;
    res.json({ service: data[0] });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/services/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (error) throw error;
    res.json({ message: 'Service deleted successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
