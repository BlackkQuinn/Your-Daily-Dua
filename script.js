const duas = [
  {
    title: "Dua for Good in Both Worlds",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    translation: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire."
  },
  {
    title: "Dua for Knowledge",
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    translation: "My Lord, increase me in knowledge."
  },
  {
    title: "Dua for Forgiveness",
    arabic: "رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
    translation: "Our Lord, we have wronged ourselves. If You do not forgive us and have mercy on us, we will surely be among the losers."
  },
  {
    title: "Dua for Ease",
    arabic: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا",
    translation: "O Allah, there is no ease except what You make easy."
  }
];

function showNewDua() {
  const random = Math.floor(Math.random() * duas.length);
  const dua = duas[random];
  document.getElementById("dua-title").innerText = dua.title;
  document.getElementById("dua-arabic").innerText = dua.arabic;
  document.getElementById("dua-translation").innerText = dua.translation;
}

// Show one dua when page loads
showNewDua();
