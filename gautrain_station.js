# Install packages (only once)
install.packages("sf")
install.packages("rmapshaper")
install.packages("tmap")
install.packages("leaflet")
install.packages("mapview")


# Load libraries
library(sf)
library(mapview)
library(leaflet)
library(rmapshaper)
library(tmap)

# Import kml layers
station_platform <- st_read("C:/Users/a0082201/OneDrive - University of Witwatersrand/Work/Projects/Gautrain/tut/kml/station platform.kml")
railway <- st_read("C:/Users/a0082201/OneDrive - University of Witwatersrand/Work/Projects/Gautrain/tut/kml/Railway.kml")
parking <- st_read("C:/Users/a0082201/OneDrive - University of Witwatersrand/Work/Projects/Gautrain/tut/kml/parking.kml")

path1 <- st_read("C:/Users/a0082201/OneDrive - University of Witwatersrand/Work/Projects/Gautrain/tut/kml/Path 1.kml")
path2 <- st_read("C:/Users/a0082201/OneDrive - University of Witwatersrand/Work/Projects/Gautrain/tut/kml/Path 2.kml")
path3 <- st_read("C:/Users/a0082201/OneDrive - University of Witwatersrand/Work/Projects/Gautrain/tut/kml/Path 3.kml")
path4 <- st_read("C:/Users/a0082201/OneDrive - University of Witwatersrand/Work/Projects/Gautrain/tut/kml/Path 4.kml")


# Convert all layers to 2D
station_platform <- st_zm(station_platform)
railway          <- st_zm(railway)
parking          <- st_zm(parking)
path1            <- st_zm(path1)
path2            <- st_zm(path2)
path3            <- st_zm(path3)
path4            <- st_zm(path4)

mapview(station_platform, color = "red") +
  mapview(railway, color = "blue") +
  mapview(parking, color = "black") +
  mapview(path1, color = "green") +
  mapview(path2, color = "orange") +
  mapview(path3, color = "purple") +
  mapview(path4, color = "yellow")