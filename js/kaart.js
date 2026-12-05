const kaart = L.map("kaart").setView([51.2085, 4.415], 11);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

const logo = L.icon({
    iconUrl: "assets/images/icon.svg",
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -26]
});

L.marker([51.2085, 4.415], {
    icon: logo
})
.addTo(kaart)
.bindPopup("Gevestigd in Antwerpen")
.openPopup();

L.circle([51.2085, 4.415], {
    color: "#1e40af",
    weight: 2,
    radius: 1000
}).addTo(kaart);