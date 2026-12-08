const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');
const { protect } = require('../middleware/auth');
router.use(protect);
router.get('/', async (req,res)=>{ try{ res.json(await Enquiry.find().sort({createdAt:-1})); }catch(e){ res.status(500).json({message:e.message}); } });
router.put('/:id', async (req,res)=>{ try{ res.json(await Enquiry.findByIdAndUpdate(req.params.id, req.body, {new:true})); }catch(e){ res.status(400).json({message:e.message}); } });
router.delete('/:id', async (req,res)=>{ try{ await Enquiry.findByIdAndDelete(req.params.id); res.json({message:'Deleted'}); }catch(e){ res.status(500).json({message:e.message}); } });
module.exports = router;
