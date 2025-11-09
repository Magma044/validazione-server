const http = require("http");
const url = require("url");
const fs = require("fs");

const porta = 3000;

const server = http.createServer((req,res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;
    const query = parsedUrl.query;

    let campiErrati = [];

    if(path == "/"){
        fs.readFile("index.html", "utf8", (err,data) => {
            if(err){
                res.writeHead(500, {"Content-Type":"text/plain"});
                res.end("Errore nel caricamento");
                return;   
            }
            res.writeHead(200, {"Content-Type":"text/html"});
            res.end(data);   
        });
    }

    else if(path == "/style.css"){
        fs.readFile("style.css", "utf8", (err,data) => {
            if(err){
                res.writeHead(500, {"Content-Type":"text/plain"});
                res.end("Errore nel caricamento");
                return;   
            }
            res.writeHead(200, {"Content-Type":"text/css"});
            res.end(data);
        }); 
    }

    else if(path == "/dati" && req.method == "GET"){
        const {nome, cognome, eta, sesso, statocivile, hobby} = query;

        if(!/[A-Za-z]+$/.test(nome)){
            campiErrati.push("Nome");
        }
        if(!/[A-Za-z]+$/.test(cognome)){
            campiErrati.push("Cognome");
        }
        if(eta < 0 || eta > 120 || isNaN(eta)){
            campiErrati.push("Età");
        }

        fs.readFile("risultato.html", "utf8", (err, data) => {
            if(err){
                res.writeHead(500, {"Content-Type":"text/plain"});
                res.end("Errore nel caricamento");
                return;
            }
            
            let valore = "Form compilato correttamente";
            if(campiErrati.length != 0){
                valore = data.replace("Form compilato correttamente", "Campi errati: "+campiErrati.join(", "));
            }
            res.writeHead(200, {"Content-Type":"text/html"});
            res.end(valore);
        });

    } else {
        res.writeHead(404, {"Content-Type":"text/plain"});
        res.end("Pagina non trovata");
    }
});

server.listen(porta, () => console.log("Server attivo su http://127.0.0.1:3000"));
