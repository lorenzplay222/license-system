const express = require('express');
const app = express();
app.use(express.json());

// Simulation d'une base de données
const whitelistedKeys = {
    "CLE-TEST-123": { owner: "Kzx", product: "Windows11_System" },
    "CONSTELLATION-ABC": { owner: "User2", product: "Windows11_System" }
};

app.post('/verify', (req, res) => {
    const { key, ownerId, product } = req.body;

    console.log(`Tentative de connexion : Clé ${key} pour le produit ${product}`);

    // On vérifie si la clé existe dans notre "database"
    if (whitelistedKeys[key]) {
        return res.json({ allowed: true, message: "Licence Valide" });
    } else {
        return res.json({ allowed: false, message: "Licence Invalide" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur de licence lancé sur le port ${PORT}`));