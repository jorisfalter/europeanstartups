const geojson = data;

mapboxgl.accessToken = "MAPBOX_PUBLIC_TOKEN_REMOVED_FROM_ARCHIVE";

const map = new mapboxgl.Map({
  container: "map",
  style: "mapbox://styles/mapbox/streets-v11",
  center: [10, 56],
  zoom: 2.7,
});

const vacancyDiv = document.getElementsByClassName("vacancy");
const vacancySkills = document.getElementsByClassName("vacancy-skills");
const vacancyEmployees = document.getElementsByClassName("vacancy-employees");
const vacancyFounded = document.getElementsByClassName("vacancy-founded");
const vacancyMission = document.getElementsByClassName("vacancy-mission");
// const vacancyAbout = document.getElementsByClassName("vacancy-about");

function buildVacancy() {
  const vacancyEl = document.createElement("div");
  vacancyEl.className = "vacancy";
  vacancyEl.innerHTML =
    "<h3>a new role title here</h3><p>a funny description here</p>";
}

// code from the next step will go here!

// add markers to map

for (const feature of geojson.features) {
  // create a HTML element for each feature
  const el = document.createElement("div");
  el.className = "marker";

  // make a marker for each feature and add to the map
  new mapboxgl.Marker(el, {
    offset: [0, -25],
    focusAfterOpen: true,
  })
    .setLngLat(feature.geometry.coordinates)
    .setPopup(
      new mapboxgl.Popup({
        offset: 25,
      }) // add popups
        .setHTML(
          `<img src=${feature.properties.pics} width="200">
      <!-- <h3>${feature.properties.title}</h3>
      <p><i class="fa fa-bullseye" aria-hidden="true"></i>${
        " " + feature.properties.description
      }</p>
      <p><i class="fas fa-users"></i>${
        " Employees " + feature.properties.employees
      }</p>
      <p><i class="fas fa-play"></i>${
        " Founded " + feature.properties.founded
      }</p>
      -->
      <p><a href=${feature.properties.about} target="_blank">About ${
            feature.properties.title
          }</a></p>

      `
        )
        .on("open", () => {
          $(vacancySkills).html(
            feature.properties.vacancyDescription.substring(0, 40) + "..."
          );
          $(vacancyEmployees).html(
            feature.properties.employees +
              " Passionate people &middot Founded " +
              feature.properties.founded
          );
          $(vacancyMission).html(
            feature.properties.description.substring(0, 40) + "..."
          );

          // $(vacancyAbout).html();

          $(vacancyDiv).show();

          // // ---- all below to pan the selected company to center
          // neLat = map.getBounds().toArray()[1][1]; // get ne latitude
          // swLat = map.getBounds().toArray()[0][1]; // get sw latitude
          //
          // // we want to make sure the popup shows above the marker, so we want to pan the marker to the bottom
          // screenHeightInDegrees = neLat - swLat;
          // console.log(screenHeightInDegrees);
          //
          // // we nemen de gulden snede, de marker moet op 1/6 liggen > dus 1/3 van het midden
          // idealPanMovement = (screenHeightInDegrees/3);
          // map.panTo([feature.geometry.coordinates[0],(feature.geometry.coordinates[1]+idealPanMovement)]);
        })
        .on("close", () => {
          $(vacancyDiv).hide();
        })
    )
    .addTo(map);
}
