const http = require('http');
const fs = require('fs');
const path = require('path');

// Configuration du port du serveur
const PORT = 8080;

// Création du serveur HTTP
const server = http.createServer((req, res) => {
    // Détermination du fichier HTML à charger en fonction de l'URL
    let filePath = '';
    
    switch (req.url) {
        case '/':
        case '/index':
            filePath = path.join(__dirname, 'index.html');
            res.statusCode = 200;
            break;
        case '/about':
            filePath = path.join(__dirname, 'about.html');
            res.statusCode = 200;
            break;
        case '/contact-me':
            filePath = path.join(__dirname, 'contact-me.html');
            res.statusCode = 200;
            break;
        default:
            // Si la route n'existe pas, on renvoie vers la page 404
            filePath = path.join(__dirname, '404.html');
            res.statusCode = 404;
            break;
    }

    // Lecture du fichier HTML sélectionné et envoi de la réponse
    fs.readFile(filePath, (err, content) => {
        if (err) {
            // En cas d'erreur critique du système de fichiers (ex: fichier effacé)
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end("Erreur interne du serveur lors du chargement de la page.");
        } else {
            // Tout est correct, on spécifie le type de contenu (HTML) et on envoie le fichier
            res.writeHead(res.statusCode, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(content);
        }
    });
});

// Lancement du serveur sur le port 8080
server.listen(PORT, () => {
    console.log(`[L'AIGLE ROYAL] Serveur actif sur http://localhost:${PORT}`);
});