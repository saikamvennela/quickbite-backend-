import http from "http";
const server = http.createServer((req, res) => {
    
    //200 OK 
    // The request is successful, so HTTP 200 (OK) is returned.
    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Welcome to QuickBite API" }));
    }
    
    //200 OK 
    // The request is successful, so HTTP 200 (OK) is returned.
    else if (req.url === "/menu" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({
            menu: ["Pizza", "Burger", "Pasta", "Biryani"]
        }));
    }

    //200 OK 
    // The request is successful, so HTTP 200 (OK) is returned.
    else if (req.url === "/order" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({
            "orders":[]
        }));
    }

    //200 OK 
    // The request is successful, so HTTP 200 (OK) is returned.
     else if (req.url === "/status" && req.method === "GET") {
       res.writeHead(200, { "Content-Type": "application/json" });
       res.end(
        JSON.stringify({
            server: "running",
            uptime: Math.floor(process.uptime()) + " seconds"
        })
    );
}

    // 404 Not Found
    // Handles any unknown route because the requested resource does not exist.
    else {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({
            error: "Route not found"
        }));
    }

});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});