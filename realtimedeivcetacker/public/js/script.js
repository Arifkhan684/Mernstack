

const socket = io();
// console.log("hey")

if (navigator.geolocation) {
    navigator.geolocation.watchPosition((position) => {
        const { latitude, longitude } = position.coords;
        socket.emit("send-location", { latitude, longitude })
    }, (error) => {
        console.log(error);
    }, {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
    }


    )

}

// const map = L.map("map").setView([0,0],10);

var map = L.map("map").setView([0, 0], 10); // Jaipur ke coordinates (example)

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "Jaipur"
}).addTo(map);


//jaipur show on map at center
const marker = {};
// socket marker logic
socket.on("receive-location", (data) => {
    const { id, latitude, longitude } = data;
    map.setView([latitude, longitude]);
    if (marker[id]) {
        marker[id].setLanLng([latitude, longitude])
    }
    else {
        marker[id] = L.marker([latitude, longitude]).addTo(map);
    }
})

socket.on("user-disconnected",(id) =>{
    if(marker[id]){
        map.removeLayer(marker[id]);
        delete marker[id]
    }
})