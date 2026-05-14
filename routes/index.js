var express = require('express');
var router = express.Router();
var Mahasiswa = require('../models/Mahasiswa');

// GET - Tampilkan semua data mahasiswa
router.get('/', async function (req, res, next) {
    try {
        const mahasiswa = await Mahasiswa.find();
        res.render('index', { title: 'CRUD Mahasiswa', mahasiswa: mahasiswa });
    } catch (err) {
        next(err);
    }
});

// POST - Tambah data mahasiswa baru
router.post('/add', async function (req, res, next) {
    try {
        const { nama, nim, jurusan, alamat } = req.body;
        const newMahasiswa = new Mahasiswa({ nama, nim, jurusan, alamat });
        await newMahasiswa.save();
        res.redirect('/');
    } catch (err) {
        next(err);
    }
});

// POST - Update data mahasiswa
router.post('/update/:id', async function (req, res, next) {
    try {
        const { nama, nim, jurusan, alamat } = req.body;
        await Mahasiswa.findByIdAndUpdate(req.params.id, { nama, nim, jurusan, alamat });
        res.redirect('/');
    } catch (err) {
        next(err);
    }
});

// GET - Hapus data mahasiswa
router.get('/delete/:id', async function (req, res, next) {
    try {
        await Mahasiswa.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (err) {
        next(err);
    }
});

module.exports = router;
