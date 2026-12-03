const kaart = L.map("kaart").setView([51.2085, 4.415], 11);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

L.marker([51.2085, 4.415])
    .addTo(kaart)
    .bindPopup("Gevestigd in Antwerpen")
    .openPopup();

L.circle([51.2085, 4.415], { color: "#1e40af", weight: 2, radius: 1000 }).addTo(kaart);