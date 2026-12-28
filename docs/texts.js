// all visible text per language, `layer` has the ids of `LAYERS` as keys
const TEXTS = {
  nl: {
    language: "Nederlands",
    search: "Zoek een adres of plaats",
    layers: "Layers",
    openHelp: "Over de layers (?)",
    close: "Sluiten",
    move: "Volgorde veranderen",
    reset: "Reset",
    features: [
      "Opacity: sleep naar links of rechts over de naam van een layer. Zo vergelijk je twee kaarten.",
      "Volgorde: sleep aan ⠿, of gebruik de pijltjes omhoog en omlaag. De bovenste layer ligt ook bovenaan op de kaart.",
      "Afspelen: druk op ▶ om de kaarten van 1777 tot vandaag in elkaar te laten overgaan, of sleep zelf over de tijdlijn.",
      "Zoeken: typ een adres of plaats in Vlaanderen of Brussel. Een cirkel duidt de plek aan.",
      "Delen: de link in de adresbalk onthoudt de plek, de layers en de volgorde. Kopieer hem om te delen of te bewaren.",
      "Reset: zet de kaart, de layers en de volgorde terug zoals in het begin. Met de terugknop van je browser maak je dat ongedaan.",
      "Taal: kies Nederlands of Engels onder de layers.",
      "Info: ⓘ opent de officiële datapagina van een layer.",
      "Help: de toets ? opent en sluit deze pagina.",
    ],
    contact: "Vragen of opmerkingen? Mail Frankie Bollaert:",
    time: "Tijd",
    play: "Afspelen",
    pause: "Pauzeren",
    loading: "Laden…",
    dataPage: "Datapagina",
    about: "Over",
    credits: "Kaarten: <a href=\"https://www.vlaanderen.be/digitaal-vlaanderen\">Digitaal Vlaanderen</a>, Ferraris en Popp: KBR, topokaarten: © <a href=\"https://www.ngi.be\">NGI</a>",
    unnamedWater: "Water zonder naam",
    placeNotFound: "Plaats niet gevonden in Vlaanderen of Brussel",
    searchFailed: "Zoeken lukt nu niet, probeer het later opnieuw",
    layer: {
      water: {
        name: "Water vandaag",
        about: "Beken, grachten en vijvers uit het GRB, de gedetailleerde referentiekaart van Vlaanderen. Zichtbaar vanaf zoom level 14. Klik op het water om de naam te zien.",
      },
      map: {
        name: "Kaart vandaag",
        about: "De GRB-basiskaart, met gebouwen, percelen, wegen, spoorwegen en water. Ze is gemaakt voor schalen van 1:250 tot 1:5.000.",
      },
      photo: {
        name: "Foto vandaag",
        about: "De recentste luchtfoto's van elk deel van Vlaanderen, genomen in de winter, wanneer bomen minder verbergen. Eén pixel is 15 cm op de grond.",
      },
      photo2000: {
        name: "Foto 2000-2003",
        about: "Luchtfoto's in kleur uit de winters van 2000 tot 2003. Eén pixel is 25 cm op de grond.",
      },
      photo1979: {
        name: "Foto 1979-1990",
        about: "Luchtfoto's in kleur uit de zomers van 1979 tot 1990. De precieze datum verschilt per gebied. Eén pixel is 1 m op de grond.",
      },
      photo1971: {
        name: "Foto 1971",
        about: "Luchtfoto's in zwart-wit uit de zomer van 1971. Eén pixel is 1 m op de grond.",
      },
      topo1969: {
        name: "Topokaart 1969",
        about: "Topografische kaart op 1:25.000, volledig nieuw gemaakt vanaf 1949 op basis van luchtfoto's. Toont de laatste uitgave tot 1969, de kaart van een gebied kan dus ouder zijn.",
      },
      topo1939: {
        name: "Topokaart 1939",
        about: "Topografische kaart op 1:20.000, bijgewerkt na de Eerste Wereldoorlog. Toont de laatste uitgave tot 1939, de kaart van een gebied kan dus ouder zijn.",
      },
      topo1904: {
        name: "Topokaart 1904",
        about: "Topografische kaart van het Militair Cartografisch Instituut. Gebouwen zijn zwart, tuinen en huizenblokken roze en verharde wegen rood. Toont de laatste uitgave tot 1904, de kaart van een gebied kan dus ouder zijn.",
      },
      topo1873: {
        name: "Topokaart 1873",
        about: "De eerste topografische kaart van België die officieren op het terrein opmaten, tussen 1860 en 1873. Ze is op 1:20.000 en toont ook hoogtelijnen.",
      },
      vandermaelen: {
        name: "Vandermaelen ca. 1850",
        about: "Topografische kaart van België op 1:20.000 door de Brusselse cartograaf Philippe Vandermaelen, gemaakt van 1846 tot 1854.",
      },
      popp: {
        name: "Popp 1842-1879",
        about: "Kadasterkaarten van Philippe-Christian Popp, met de percelen van elke gemeente op 1:1.250 tot 1:5.000. Voor sommige gebieden is er geen kaart.",
      },
      buurtwegen: {
        name: "Buurtwegen ca. 1840",
        about: "Atlas der Buurtwegen, opgemaakt door de wet van 10 april 1841. De atlas legde vast welke kleine wegen en voetwegen openbaar waren. De meeste detailplannen zijn op 1:2.500.",
      },
      ferraris: {
        name: "Ferraris 1777",
        about: "Met de hand getekende kaart van de Oostenrijkse Nederlanden op 1:11.520, gemaakt van 1771 tot 1778 onder leiding van generaal de Ferraris. Het is de eerste systematische kaart op grote schaal van het huidige België. De ligging is niet overal precies.",
      },
      relief: {
        name: "Reliëf",
        about: "Hillshade van de bodem, op basis van LiDAR-metingen van 2013 tot 2015, zonder gebouwen en bomen. De hoogtes zijn dubbel zo groot getekend, zodat oude grachten en dijken beter opvallen.",
      },
    },
  },
  en: {
    language: "English",
    search: "Find an address or place",
    layers: "Layers",
    openHelp: "About the layers (?)",
    close: "Close",
    move: "Change the order",
    reset: "Reset",
    features: [
      "Opacity: drag left or right on the name of a layer. This lets you compare two maps.",
      "Order: drag ⠿, or use the up and down keys on it. The top layer is also on top on the map.",
      "Play: press ▶ to fade through the maps from 1777 to today, or drag the timeline yourself.",
      "Search: type an address or place in Flanders or Brussels. A circle marks the spot.",
      "Share: the link in the address bar holds the place, the layers and the order. Copy it to share or keep it.",
      "Reset: puts the map, the layers and the order back to the start. The back button of your browser undoes it.",
      "Language: choose Dutch or English below the layers.",
      "Info: ⓘ opens the official data page of a layer (in Dutch).",
      "Help: the ? key opens and closes this page.",
    ],
    contact: "Questions or remarks? Mail Frankie Bollaert:",
    time: "Time",
    play: "Play",
    pause: "Pause",
    loading: "Loading…",
    dataPage: "Data page",
    about: "About",
    credits: "Maps: <a href=\"https://www.vlaanderen.be/digitaal-vlaanderen\">Digitaal Vlaanderen</a>, Ferraris and Popp: KBR, topo maps: © <a href=\"https://www.ngi.be\">NGI</a>",
    unnamedWater: "Water without a name",
    placeNotFound: "Place not found in Flanders or Brussels",
    searchFailed: "Search is not available now",
    layer: {
      water: {
        name: "Water today",
        about: "Streams, ditches and ponds from the GRB, the detailed reference map of Flanders. Visible from zoom level 14. Click a shape to see its name.",
      },
      map: {
        name: "Map today",
        about: "The GRB base map, with buildings, parcels, roads, railways and water. It is made for scales from 1:250 to 1:5,000.",
      },
      photo: {
        name: "Photo today",
        about: "The most recent aerial photos for each part of Flanders, taken in winter, when trees hide less. One pixel is 15 cm on the ground.",
      },
      photo2000: {
        name: "Photo 2000-2003",
        about: "Color aerial photos from the winters of 2000 to 2003. One pixel is 25 cm on the ground.",
      },
      photo1979: {
        name: "Photo 1979-1990",
        about: "Color aerial photos from the summers of 1979 to 1990. The exact date is different for each area. One pixel is 1 m on the ground.",
      },
      photo1971: {
        name: "Photo 1971",
        about: "Black and white aerial photos from the summer of 1971. One pixel is 1 m on the ground.",
      },
      topo1969: {
        name: "Topo map 1969",
        about: "Topographic map at 1:25,000, made completely new from 1949 with aerial photos. Shows the last edition up to 1969, so the map of an area can be older.",
      },
      topo1939: {
        name: "Topo map 1939",
        about: "Topographic map at 1:20,000, updated after the First World War. Shows the last edition up to 1939, so the map of an area can be older.",
      },
      topo1904: {
        name: "Topo map 1904",
        about: "Topographic map by the Military Cartographic Institute. Buildings are black, gardens and blocks of houses pink, and paved roads red. Shows the last edition up to 1904, so the map of an area can be older.",
      },
      topo1873: {
        name: "Topo map 1873",
        about: "The first topographic map of Belgium that officers measured in the field, between 1860 and 1873. It is at 1:20,000 and also shows contour lines.",
      },
      vandermaelen: {
        name: "Vandermaelen c. 1850",
        about: "Topographic map of Belgium at 1:20,000 by the Brussels cartographer Philippe Vandermaelen, made from 1846 to 1854.",
      },
      popp: {
        name: "Popp 1842-1879",
        about: "Cadastral maps by Philippe-Christian Popp, with the parcels of each municipality at 1:1,250 to 1:5,000. Some areas have no map.",
      },
      buurtwegen: {
        name: "Buurtwegen c. 1840",
        about: "Atlas of local roads, made because of the law of 10 April 1841. It recorded which small roads and footpaths were public. Most detail plans are at 1:2,500.",
      },
      ferraris: {
        name: "Ferraris 1777",
        about: "Hand-drawn map of the Austrian Netherlands at 1:11,520, made from 1771 to 1778 under General de Ferraris. It is the first systematic large-scale map of what is now Belgium. Positions can be inexact.",
      },
      relief: {
        name: "Relief",
        about: "Shaded ground surface from laser measurements of 2013 to 2015, without buildings and trees. Heights are drawn at twice their size, so old ditches and banks are easier to see.",
      },
    },
  },
};
