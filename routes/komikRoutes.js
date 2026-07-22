const express = require('express');
const router = express.Router();
const { getAllKomik, getKomikById, createKomik, updateKomik, deleteKomik } = require('../controller/komikController');

router.get('/', getAllKomik);
router.get('/:id', getKomikById);
router.post('/', createKomik);
router.put('/:id', updateKomik);
router.delete('/:id', deleteKomik);

module.exports = router;
