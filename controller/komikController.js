const db = require('../models');

const getAllKomik = async (req, res) => {
    try {
        const data = await db.komik.findAll();
        res.json(data);
    } catch (err) {
        console.error('gagal mengambil data', err.message);
        res.status(500).json({ message: err.message });
    }
};

const getKomikById = async (req, res) => {
    try {
        const data = await db.komik.findByPk(req.params.id);
        if (!data) return res.status(404).json({ message: 'data tidak ditemukan' });
        res.json(data);
    } catch (err) {
        console.error('gagal mengambil data by id', err.message);
        res.status(500).json({ message: err.message });
    }
};

const createKomik = async (req, res) => {
    try {
        const { title, description, author } = req.body;
        const newkomik = await db.komik.create({ title, description, author });
        res.status(201).json(newkomik);
    } catch (err) {
        console.error('gagal membuat data', err.message);
        res.status(500).json({ message: err.message });
    }
};

const updateKomik = async (req, res) => {
    try {
        const data = await db.komik.findByPk(req.params.id);
        if (!data) return res.status(404).json({ message: 'data tidak ditemukan' });
        const { title, description, author } = req.body;
        await data.update({ title, description, author });
        res.json(data);
    } catch (err) {
        console.error('gagal mengupdate data', err.message);
        res.status(500).json({ message: err.message });
    }
};

const deleteKomik = async (req, res) => {
    try {
        const data = await db.komik.findByPk(req.params.id);
        if (!data) return res.status(404).json({ message: 'data tidak ditemukan' });
        await data.destroy();
        res.json({ message: 'data berhasil dihapus' });
    } catch (err) {
        console.error('gagal menghapus data', err.message);
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getAllKomik, getKomikById, createKomik, updateKomik, deleteKomik };
 