var map = L.map('map').setView([28.3, 84], 7);

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{
    attribution: '© OpenStreetMap'
}
).addTo(map);

function getColor(d){
    return d > 40000 ? '#7f0000' :
           d > 30000 ? '#b30000' :
           d > 20000 ? '#d7301f' :
           d > 10000 ? '#ef6548' :
                        '#fcbba1';
}

function style(feature){
    return {
        fillColor: getColor(feature.properties.tourists),
        weight: 2,
        opacity: 1,
        color: 'white',
        fillOpacity: 0.8
    };
}

const info = L.control({position: 'topright'});

info.onAdd = function () {
    this._div = L.DomUtil.create('div', 'info');
    this.update();
    return this._div;
};

info.update = function (props) {
    this._div.innerHTML = props
        ? `<h4>${props.shapeName}</h4>
           <b>Tourists:</b> ${props.tourists.toLocaleString()}`
        : 'Hover over a province';
};

info.addTo(map);

let geojson;

function highlightFeature(e) {
    const layer = e.target;

    layer.setStyle({
        weight: 4,
        color: '#333',
        fillOpacity: 0.9
    });

    info.update(layer.feature.properties);
}

function resetHighlight(e) {
    geojson.resetStyle(e.target);
    info.update();
}

function onEachFeature(feature, layer) {
    layer.on({
        mouseover: highlightFeature,
        mouseout: resetHighlight
    });
}

fetch('data/geoBoundaries-NPL-ADM1_simplified.geojson')
.then(response => response.json())
.then(data => {

    geojson = L.geoJSON(data, {
        style: style,
        onEachFeature: onEachFeature
    }).addTo(map);

    map.fitBounds(geojson.getBounds());

});