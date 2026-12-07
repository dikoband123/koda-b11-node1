const fisy = require("node:fs");

const musics = [
  {
    bandName: "Avenged Sevenfold",
    songs: [
      "Seize the Day",
      "Danger Line",
      "Dear God",
      "Nightmare",
      "Gunslinger",
    ],
  },
  {
    bandName: "Dream Theater",
    songs: [
      "Another Day",
      "Panic Attack",
      "Sleeping Giant",
      "As I Am",
      "A View from the Top of the World",
    ],
  },
  {
    bandName: "Queen",
    songs: [
      "Bohemian Rhapsody",
      "Somebody To Love",
      "Killer Queen",
      "I Want to Break Free",
      "We Will Rock You",
    ],
  },
];

function bandAndSongsName(x) {
  for (let i = 0; i < 5; i++) {
    fisy.writeFile(
      `${musics[x].bandName} - ${musics[x].songs[i]}.mp3`,
      "musik dimainkan",
      function (error) {
        console.log("Ada kesalahan");
      },
    );
  }
}

bandAndSongsName(0);
bandAndSongsName(1);
bandAndSongsName(2);
