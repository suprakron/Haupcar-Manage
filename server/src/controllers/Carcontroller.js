const db = require('../models/car');

module.exports = {
    getAll: (req, res) => {
        db.all(`SELECT * FROM Carcontroller ORDER BY id ASC`, [], (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(rows);  
        });
    },

    getOne: (req, res) => {
        const { id } = req.params;
        db.get(`SELECT * FROM Carcontroller WHERE id = ?`, [id], (err, row) => {
            if (err) return res.status(500).json({ error: err.message });
            if (!row) return res.status(404).json({ error: 'Not found' });
            res.json(row);
        });
    },

    create: (req, res) => {
        const { carnum, carbrand, carmodel, note, Etc } = req.body;
        db.run(
            `INSERT INTO Carcontroller (carnum, carbrand, carmodel, note, Etc) VALUES (?, ?, ?, ?, ?)`,
            [carnum, carbrand, carmodel, note, Etc],
            function(err) {
                if (err) return res.status(400).json({ error: err.message });
                res.status(201).json({ id: this.lastID, carnum, carbrand, carmodel, note, Etc });
            }
        );
    },

    update: (req, res) => {
        const { id } = req.params;
        const { carnum, carbrand, carmodel, note, Etc } = req.body;
        db.run(
            `UPDATE Carcontroller SET carnum = ?, carbrand = ?, carmodel = ?, note = ?, Etc = ? WHERE id = ?`,
            [carnum, carbrand, carmodel, note, Etc, id],
            function(err) {
                if (err) return res.status(400).json({ error: err.message });
                if (this.changes === 0) return res.status(404).json({ error: 'Not found' });
                res.json({ id, carnum, carbrand, carmodel, note, Etc });
            }
        );
    },

    remove: (req, res) => {
        const { id } = req.params;
        db.run(`DELETE FROM Carcontroller WHERE id = ?`, [id], function(err) {
            if (err) return res.status(500).json({ error: err.message });
            if (this.changes === 0) return res.status(404).json({ error: 'Not found' });
            res.status(204).send();
        });
    }
};
