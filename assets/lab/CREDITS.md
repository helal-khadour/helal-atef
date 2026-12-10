# Lab: design classics in pixels

The Lab's viewer shows four design classics as pixel drawings. Each PNG is a small pixel map with a transparent backdrop, one image pixel per cell. They were made from reference photos the site owner supplied. The source photos are not part of the site.

| File | Subject |
|---|---|
| savoye.png | Villa Savoye, Le Corbusier, 1931 |
| lcw.png | LCW chair, Charles and Ray Eames, 1945 |
| juicy.png | Juicy Salif, Philippe Starck, 1990 |
| tp1.png | TP 1, Dieter Rams for Braun, 1959 |

To regenerate a map, reduce the photo to about 110 to 140 cells on its long side, quantize it to about 18 to 28 colors, and make the backdrop transparent.

# Lab: record player

The record player plays five public-domain works, synthesized live in the browser. The note data in `js/lab-music.js` was read from the music21 corpus:

| Piece | Corpus file |
|---|---|
| J. S. Bach, chorale from BWV 140, Wachet auf | bwv140.7 |
| F. Chopin, Mazurka in C-sharp minor, Op. 6 No. 2 | chopin/mazurka06-2.krn |
| J. S. Bach, Passion Chorale from the St Matthew Passion, BWV 244 | bwv244.62 |
| F. Schubert, Der Lindenbaum, from Winterreise, D. 911 | schubert/Lindenbaum.xml |
| R. Schumann, Aus meinen Tränen spriessen, Dichterliebe, Op. 48 | schumann/dichterliebe_no2.xml |
