document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize the map and set view to Galle, Sri Lanka
    // Coordinates: Latitude 6.0338, Longitude 80.2164
    const map = L.map('map').setView([6.0338, 80.2164], 14);

    // 2. Add Base Map Layers
    const osmBase = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });
    
    const satelliteBase = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri'
    });

    osmBase.addTo(map); // Default active base map

    // 3. Define Layer Groups for Layer Control
    const attractionsLayer = L.layerGroup().addTo(map);
    const boundaryLayer = L.layerGroup().addTo(map);

    // 4. Custom Marker Icons
    const tourismIcon = L.divIcon({
        html: '<i class="fas fa-camera-retro fa-2x" style="color: #D4A373;"></i>',
        className: 'custom-map-icon',
        iconSize: [30, 30],
        iconAnchor: [15, 30]
    });

    // 5. Load external GeoJSON data (Mockup implementation)
    // In a real environment, this fetches the files from your /data/ folder
    
    fetch('data/attractions.geojson')
        .then(response => response.json())
        .then(data => {
            L.geoJSON(data, {
                pointToLayer: function (feature, latlng) {
                    return L.marker(latlng, {icon: tourismIcon});
                },
                onEachFeature: function (feature, layer) {
                    // Create an interactive popup
                    const popupContent = `
                        <div style="font-family: 'Poppins', sans-serif;">
                            <h4 style="margin: 0 0 5px 0; color: #2F4F4F;">${feature.properties.name}</h4>
                            <p style="margin: 0; font-size: 0.9em;"><strong>Category:</strong> ${feature.properties.category}</p>
                            <p style="margin: 5px 0 0 0; font-size: 0.85em;">${feature.properties.description}</p>
                        </div>
                    `;
                    layer.bindPopup(popupContent);
                }
            }).addTo(attractionsLayer);
        })
        .catch(err => console.log("Note: Running locally without a server may block GeoJSON loading due to CORS."));

    // 6. Layer Control Panel
    const baseMaps = {
        "OpenStreetMap (Standard)": osmBase,
        "Satellite Imagery": satelliteBase
    };

    const overlayMaps = {
        "Attractions": attractionsLayer,
        "City Boundary": boundaryLayer
    };

    L.control.layers(baseMaps, overlayMaps, { position: 'topright' }).addTo(map);
});