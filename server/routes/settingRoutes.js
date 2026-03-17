const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

// GET /api/settings/:key
router.get('/:key', async (req, res, next) => {
  try {
    const { key } = req.params;
    const { data, error } = await supabase.from('settings').select('*').eq('key', key).single();
    if (error && error.code !== 'PGRST116') throw error; // PGRST116 is no rows
    res.json({ setting: data });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/settings/:key
router.patch('/:key', async (req, res, next) => {
  try {
    const { key } = req.params;
    const { value } = req.body;
    
    // Upsert since it's a setting
    const { data, error } = await supabase
      .from('settings')
      .upsert([{ key, value, updated_at: new Date() }])
      .select();

    if (error) throw error;
    res.json({ setting: data[0] });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
