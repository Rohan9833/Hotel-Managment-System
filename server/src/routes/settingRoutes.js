const express = require('express');
const router = express.Router();
const Setting = require('../models/Setting');
const { protect } = require('../middleware/auth');
router.get('/', async (req,res)=>{ try{ res.json(await Setting.findOne() || {}); }catch(e){ res.status(500).json({message:e.message}); } });
router.put('/', protect, async (req,res)=>{ try{ let s=await Setting.findOne(); if(!s) s=await Setting.create(req.body); else { Object.assign(s, req.body); await s.save(); } res.json(s); }catch(e){ res.status(400).json({message:e.message}); } });
module.exports = router;
