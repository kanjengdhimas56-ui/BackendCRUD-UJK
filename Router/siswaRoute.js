const express = require('express');
const router = express.Router();

const siswaController = require('../Controllers/siswaController');

router.get('/siswa', siswaController.getAll);
router.get('/siswa/:kode_siswa', siswaController.getById);
router.post('/siswa', siswaController.create);
router.put('/siswa/:kode_siswa', siswaController.update);
router.delete('/siswa/:kode_siswa', siswaController.delete);

module.exports = router;