(function () {
  "use strict";

  const sourceFeatures = window.startupData?.features ?? [];
  const features = sourceFeatures.filter((feature) => {
    const coordinates = feature?.geometry?.coordinates;
    return Boolean(
      feature?.properties?.title &&
      Array.isArray(coordinates) &&
      coordinates.length === 2 &&
      coordinates.every(Number.isFinite)
    );
  });

  const status = document.getElementById("map-status");
  const companyCard = document.getElementById("company-card");
  const companyImage = document.getElementById("company-image");
  const companyName = document.getElementById("company-name");
  const companyMeta = document.getElementById("company-meta");
  const companyDescription = document.getElementById("company-description");
  const companyOpening = document.getElementById("company-opening");
  const companyLink = document.getElementById("company-link");
  const closeButton = document.getElementById("company-close");

  document.getElementById("company-count").textContent = `${features.length} companies`;

  const map = new maplibregl.Map({
    container: "map",
    style: "https://tiles.openfreemap.org/styles/liberty",
    center: [10, 56],
    zoom: window.matchMedia("(max-width: 640px)").matches ? 2.4 : 3,
    minZoom: 2,
    maxZoom: 15,
    attributionControl: false,
  });

  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
  map.addControl(
    new maplibregl.AttributionControl({ compact: true }),
    "bottom-right"
  );

  function safeExternalUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? url.href : null;
    } catch {
      return null;
    }
  }

  function showCompany(feature) {
    const properties = feature.properties;
    const companyUrl = safeExternalUrl(properties.about);
    const opening = String(properties.vacancyDescription || "").trim();

    companyImage.src = properties.pics;
    companyImage.alt = `${properties.title} workplace`;
    companyName.textContent = properties.title;
    companyMeta.textContent = `${properties.employees} people · Founded ${properties.founded}`;
    companyDescription.textContent = properties.description;

    companyOpening.hidden = !opening;
    companyOpening.textContent = opening ? `2025 role snapshot: ${opening}` : "";

    companyLink.hidden = !companyUrl;
    if (companyUrl) {
      companyLink.href = companyUrl;
      companyLink.setAttribute("aria-label", `Visit ${properties.title} company page`);
    }

    companyCard.hidden = false;
    companyCard.classList.add("is-visible");
  }

  function hideCompany() {
    companyCard.classList.remove("is-visible");
    companyCard.hidden = true;
  }

  closeButton.addEventListener("click", hideCompany);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hideCompany();
  });

  for (const feature of features) {
    const markerButton = document.createElement("button");
    markerButton.type = "button";
    markerButton.className = "startup-marker";
    markerButton.setAttribute("aria-label", `Show ${feature.properties.title}`);
    markerButton.title = feature.properties.title;

    const popupContent = document.createElement("strong");
    popupContent.textContent = feature.properties.title;
    const popup = new maplibregl.Popup({
      closeButton: false,
      closeOnClick: false,
      offset: 28,
    }).setDOMContent(popupContent);

    markerButton.addEventListener("mouseenter", () => popup.addTo(map));
    markerButton.addEventListener("mouseleave", () => popup.remove());
    markerButton.addEventListener("focus", () => popup.addTo(map));
    markerButton.addEventListener("blur", () => popup.remove());
    markerButton.addEventListener("click", () => {
      showCompany(feature);
      map.easeTo({ center: feature.geometry.coordinates, zoom: Math.max(map.getZoom(), 5) });
    });

    new maplibregl.Marker({ element: markerButton, anchor: "bottom" })
      .setLngLat(feature.geometry.coordinates)
      .setPopup(popup)
      .addTo(map);
  }

  map.on("load", () => {
    document.body.classList.add("map-ready");
    status.hidden = true;
  });

  map.on("error", (event) => {
    console.error("Map error", event.error);
    status.hidden = false;
    status.textContent = "The map could not be loaded.";
    status.classList.add("is-error");
  });
})();
