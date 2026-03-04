/*let options = {
    enableHighAccuracy: true,
    timeout: 5000,
    maximumAge: 0
}

if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(success, error, options)
}else{
    alert("Los servicios de geolocalización no están disponibles")
}

function success(position){
    let latitude = position.coords.latitude;
    let longitude = position.coords.longitude;

    let map = L.map('map',{
        center: [latitude, longitude],
        zoom: 14,
    })

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: 'Mi openStreetMap'
    }).addTo(map)

    let inicio = L.icon({
        iconUrl: '/assets/iconos/location1.png',
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
    })

    let final = L.icon({
        iconUrl: '/assets/iconos/location2.png',
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
    })


L.marker([39.46490950788093, -0.3709946150135717], {icon: inicio}).addTo(map);

L.Routing.control({
        waypoints: [
            L.latLng(latitude, longitude),
            L.latLng(39.46490950788093, -0.3709946150135717)
        ],
        language: 'es',
        createMarker: function(i, wp, nWps){
            switch(i){
                case 0:
                    return L.marker(wp.latLng, {icon: inicio, draggable: true}).bindPopup('Estoy aquí')
                case nWps-1:
                    return L.marker(wp.latLng, {icon: final, draggable: true}).bindPopup('He llegado')
            }
        }
    }).addTo(map)

} 

function error(){
    let map = L.map('map',{
        center: [39.46490950788093, -0.3709946150135717],
        zoom: 14,
    })

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: 'Mi openStreetMap'
    }).addTo(map)

} 


*/

let options = {
    enableHighAccuracy: true,
    timeout: 5000, 
    maximumAge:0
}


if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(
        success,
        error,
        options
    )

}else{
    alert("Los servicios de geolocalización no están disponibles")
}

//Si todo va bien, se dibuja el mapa, se calcula la ruta y se enseña
function success(position){
    let latitude = position.coords.latitude;
    let longitude = position.coords.longitude;

    
    let map = L.map('map',{
        center: [latitude, longitude],
        zoom: 14,
    })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: 'Mi openStreetMap'}).addTo(map)
L.marker([39.46469, -0.3736768,17]).addTo(map);

    //**** Definir icono ***** */

    let inicio = L.icon({
        iconUrl: '../assets/iconos/location1.png',
        shadowUrl: '../assets/iconos/location2.png',
        iconSize: [38,40],
        shadowSize: [50,64],
        iconAnchor: [22,94],
        shadowAnchor: [4,62],
        popupAnchor: [-3,-76]
    })

    let final = L.icon({
        iconUrl: './assets/leaf-red.png',
        shadowUrl: './assets/leaf-shadow.png',
        iconSize: [38,50],
        shadowSize: [50,64],
        iconAnchor: [22,94],
        shadowAnchor: [4,62],
        popupAnchor: [-3,-76]
    })



    /*****Calcular ruta.  */
    let control = L.Routing.control({
        waypoints: [
            L.latLng(latitude, longitude),
            L.latLng(39.46469, -0.3736768)
        ],
        language:'es',
        createMarker: function(i, wp, nWps){
            switch(i){
                case 0: 
                    return L.marker(wp.latLng,{icon:inicio, draggable:true}).bindPopup("Inicio");
                case nWps-1:
                    return L.marker(wp.latLng,{icon:final, draggable:true}).bindPopup("Final");

                   
            }
        }

    }).addTo(map)
}

//si va mal, se pondrá un mapa normal (se refiere a poner un mapa simple)
function error(){
    let map = L.map('map',{
        center: [37.17059, -3.60552],
        zoom: 14,
    })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: 'Mi openStreetMap'}).addTo(map)
}
