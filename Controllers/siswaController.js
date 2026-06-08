const pool = require("../config/db");
module.exports = {
    getAll: async (req, res, next) => {
        try {
            const [rows] = await pool.execute(
                `SELECT * FROM data_siswa;`
            );
            return res.json(rows)
        } catch(err) {
            next(err)
        }
    },
    getById: async (req, res, next) => {
        try {
            const id = parseInt(req.params.kode_siswa, 10);
            const [rows] = await pool.execute(
            `SELECT d.* FROM data_siswa d
            WHERE d.kode_siswa = ?`, [id]
            );
            if(rows.length === 0) return res.status(404).json({message: "Siswa tidak ditemukan!"})
            res.json(rows[0])
        } catch(err) {
            next(err)
        }
    },
    //create
    create: async (req, res, next) => {
        try {
            const { nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa } = req.body;
            const kodeSiswa = req.user ? req.data_siswa.kode_siswa : null;
            const [result] = await pool.execute(
                `INSERT INTO data_siswa (nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa) values(?, ?, ?, ?)`, 
                [nama_siswa, alamat_siswa || null, tgl_siswa || null, jurusan_siswa]
            );
            res.status(201).json({ kode_siswa: result.insertId, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa })
        } catch(err) {
            next(err)
        }
    },
    //update
    update: async (req, res, next) => {
        try {
            const id = parseInt(req.params.kode_siswa, 10);
            const { nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa } = req.body;

            const fields = [];
            const values = [];
            if(nama_siswa !== undefined){fields.push("nama_siswa = ?"); values.push(nama_siswa)}
            if(alamat_siswa !== undefined){fields.push("alamat_siswa = ?"); values.push(alamat_siswa)}
            if(tgl_siswa !== undefined){fields.push("tgl_siswa = ?"); values.push(tgl_siswa)}
            if(jurusan_siswa !== undefined){fields.push("jurusan_siswa = ?"); values.push(jurusan_siswa)}

            if(fields.length === 0) return res.status(400).json({message: "NOTHING TO UPDATE"})

            values.push(id);
            const sql = `UPDATE data_siswa SET ${fields.join(", ")} WHERE kode_siswa = ?`;
            const [result] = await pool.execute(sql, values);
            if(result.affectedRows === 0) return res.status(404).json({message: "Siswa tidak ditemukan!"})
            res.json({message: "Siswa berhasil diperbarui"});
        } catch(err) {
            next(err)
        }
    },
    //delete
    delete: async (req, res, next) => {
        try {
            const id = parseInt(req.params.kode_siswa, 10);
            const [result] = await pool.execute(`DELETE FROM data_siswa WHERE kode_siswa = ?`, [id]);
            if(result.affectedRows === 0) return res.status(404).json({message: "Siswa tidak ditemukan!"})
            res.json({message: "Siswa berhasil dihapus"});
        } catch(err) {
            next(err)
        }
    }
};