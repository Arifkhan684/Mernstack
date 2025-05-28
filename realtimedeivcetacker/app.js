const express = require("express")
const app = express();
const path = require("path")

let port = 3000;
//in easy way we can say that we setup the socket.io //start
//socketio run on http server
const http = require("http");

const socketio = require("socket.io")
//create a http server
const server = http.createServer(app)
const io = socketio(server);
//end
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

io.on("connection", (socket) => {
    socket.on("send-location", function (data) {
        io.emit("receive-location", { id: socket.id, ...data })
    })
    socket.on("disconnect", function () {
        io.emit("user-disconnected", socket.id);
    })
});

app.get("/", (req, res) => {
    res.render("index")
})

server.listen(port, () => {
    console.log("server is working...")
})

