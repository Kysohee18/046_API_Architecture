const express = require('express');
const router = express.Router();
const komikcontroller = require('../controller/komikController');

router.get('/komik',komikcontroller.getAllKomik);
router.get('/komik/:id',komikcontroller.getKomikById);
router.post('/komik',komikcontroller.createKomik);
router.put('/komik/:id',komikcontroller.updateKomik);
router.delete('/komik/:id',komikcontroller.deleteKomik);

module.exports = router;
