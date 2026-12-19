# Survey of the real place, from OpenStreetMap

Pulled with Overpass, 19 Dec 2026. Coordinates are WGS84 from OSM. Metres computed at this
latitude: 1 degree latitude = 111,320 m, 1 degree longitude = 109,780 m.

## Elements

| Element | OSM id | Type | Bounding box (lat / lon) | Size |
| --- | --- | --- | --- | --- |
| Sri Padmanabhaswamy Temple (compound) | relation 1650471 | place_of_worship | 8.48205-8.48346 / 76.94290-76.94486 | 157 m N-S x 215 m E-W |
| Padmatheertha Pond | way 28188008 | natural=water | 8.48295-8.48363 / 76.94505-76.94642 | 76 m x 151 m |
| East Fort Gate | way 1418125299 | historic=city_gate | 8.48260-8.48297 / 76.94724-76.94733 | 40 m x 10 m |
| East Fort | way 87394427 | - | 8.48302-8.48412 / 76.94738-76.94751 | 122 m x 14 m |
| Sree Padmanabhaswamy Temple Street | way 28188023 | highway | 8.48277-8.48280 / 76.94495-76.94651 | 171 m long, 4 m wide |
| Padmanabhaswamy Temple Parking | way 315268834 | amenity=parking | 8.48025-8.48054 / 76.94495-76.94576 | 32 m x 89 m |

## Relative positions, measured from the compound centre (8.48275, 76.94388)

- Padmatheertha Pond centre: 59 m north, 204 m east. Its west edge is about 20 m from the compound's east edge.
- East Fort Gate: 3 m north, 372 m east. So the gate is due east of the temple, not opposite the pond.
- Temple Street runs east from the compound's east side to the gate, 171 m of frontage.

## What this says about the layout

The pond is not due east of the sanctum on the same axis as the gate: it sits north-east, between
the compound and the gate, offset about 59 m north. The gate is on the same east-west line as the
temple centre. That is the arrangement to build, and it is a correction to the brief's wording that
the tank sits opposite the east entrance.

## Disagreement with the plan

The CC0 plan (ref/temple-map.jpg) shows the internal arrangement only: four corner towers, the
outer enclosure, the second ring, the sanctum with four mandapams, and the east entrance with its
steps. It carries no scale and no surrounding town. Where the two disagree, OSM is trusted for
position and size, the plan for internal arrangement.

## Not yet measured

- The East Fort wall line as a continuous polygon around the fort area: only the gate and one wall
  way are mapped in detail in this bbox.
- Street blocks outside the wall: present in OSM but not yet extracted as a footprint set.
