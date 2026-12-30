/**
 * English guide. A faithful, sentence-by-sentence translation of the Urdu booklet
 * "Umrah ka Tareeqa, Qadam ba Qadam" by Nadeem Shafi (see data/urdu.js and
 * content/source_urdu.md). Same chapters, pages and sections as the Urdu file.
 */

export const chapters = [
  {
    id: 1,
    title: "Ihram",
    icon: "ihram",
    description: "Preparation, intention and restrictions",
    pages: [
      {
        id: 0,
        type: "chapter_cover",
        title: "Ihram",
        subtitle: "Read as you go, do as you read",
      },
      {
        id: 1,
        type: "content",
        sections: [
          { type: "heading", text: "Preparing for Ihram" },
          {
            type: "body",
            text:
              "Get a haircut. Have your beard lined. Trim your moustache. Cut your nails. Remove unwanted body hair. Take a bath (ghusl) with the intention of Ihram, or else make wudu.",
          },
          { type: "heading", text: "Putting on the Ihram" },
          {
            type: "body",
            text:
              "Take two unstitched sheets. Tie one like a tehband (waist wrap) and wrap the other so that both shoulders are covered. Tie the waist sheet above the navel. If the navel shows, the satr is uncovered, and in that state neither salah nor tawaf will be valid.",
          },
          {
            type: "body",
            text:
              "The Ihram can be put on at home, at the airport, or even on the plane. The condition is that the Ihram is put on and the intention of Umrah is made before the Miqat is reached. It is better to put on the Ihram at the airport. Take off your shoes and wear hawai chappals (open slippers).",
          },
          {
            type: "body",
            text:
              "Women keep wearing their stitched clothes and shoes as usual, and keep the head covered in such a way that the cloth does not touch the face. This is the Ihram for women. It is better for women to cover the rest of the body with a burqa or abaya.",
          },
          {
            type: "body",
            text:
              "However, those who intend to go to Madinah Munawwarah first instead of Makkah should not put on the Ihram here. They should put on the Ihram when leaving Madinah Tayyibah for Makkah al-Mukarramah.",
          },
          { type: "diagram", diagramId: "ihram_garment" },
        ],
      },
      {
        id: 2,
        type: "content",
        sections: [
          { type: "heading", text: "Nafl Prayer" },
          {
            type: "body",
            text:
              "If it is not a makrooh (disliked) time, for example the time after the Fajr and Asr prayers or the time of zawal (midday), then with the intention of Ihram, cover your head and offer two rak'ahs of nafl like any ordinary nafl prayer. It is better to recite Surah al-Kafirun in the first rak'ah and Surah al-Ikhlas in the second. If it is a makrooh time, make the intention of Umrah without praying the two rak'ahs.",
          },
          {
            type: "body",
            text:
              "Remember that right after the nafl prayer, men should uncover their heads, that is, take off the cap and so on. Then make the intention.",
          },
          { type: "heading", text: "Intention (Niyyah)" },
          {
            type: "arabic_translation",
            text: "\u201cO Allah, I intend to perform Umrah. Make it easy for me and accept it.\u201d",
          },
          {
            type: "body",
            text:
              "After making the intention, reciting the Talbiyah once is necessary (wajib): men in a slightly raised voice, women in a low voice. Reciting it three times is sunnah.",
          },
        ],
      },
      {
        id: 3,
        type: "content",
        sections: [
          { type: "heading", text: "Talbiyah" },
          {
            type: "arabic",
            arabic: "لَبَّيْكَ اللّٰهُمَّ لَبَّيْكَ",
            translation: "Here I am. O Allah, here I am.",
          },
          {
            type: "arabic",
            arabic: "لَبَّيْكَ لَا شَرِيْكَ لَكَ لَبَّيْكَ",
            translation: "Here I am, You have no partner, here I am.",
          },
          {
            type: "arabic",
            arabic: "إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ لَا شَرِيْكَ لَكَ",
            translation: "Surely all praise and blessings are Yours. The kingdom is Yours. You have no partner.",
          },
          { type: "divider" },
          { type: "heading", text: "Duas after the Talbiyah" },
          {
            type: "body",
            text:
              "After the Talbiyah, recite durood shareef and make plenty of dua. No particular dua is fixed. Whatever duas you make, make this dua along with them.",
          },
          {
            type: "arabic_translation",
            text:
              "\u201cO Allah, I ask You for Your pleasure and for Jannah, and I seek Your refuge from Your displeasure and from the Fire. O Allah, grant me the ability to give up forever the things You have made haram. O Allah, accept on my behalf all the duas that the Prophet \uFDFA made or taught on this occasion.\u201d",
          },
          {
            type: "body",
            text:
              "Ihram is not just the name for taking on two sheets. As soon as the intention is made, the following restrictions apply to the person in Ihram. The first three restrictions are for men only, and the remaining six apply equally to women and men.",
          },
        ],
      },
      {
        id: 4,
        type: "content",
        sections: [
          { type: "heading", text: "Restrictions of Ihram" },
          {
            type: "list",
            items: [
              "Men may not wear stitched clothes such as a kurta, shalwar, cap, gown, vest, shorts, or any cloth stitched to the shape of the body. Women, however, will wear stitched clothes.",
              "Men may not cover the head or face with any cloth, cap or hand. Women will keep the face open but keep the head covered.",
              "Men may not wear closed shoes. Wear shoes that leave the raised bone on top of the foot clearly visible, for example hawai chappals.",
              "Men and women may neither pluck nor cut any hair of the body.",
              "Men and women may neither cut nor break their nails.",
              "Neither may apply perfume or eat anything perfumed. Scented soap and tissue paper may not be used.",
              "Do not hunt, do not point towards game, and do not help a hunter. Do not cut trees, grass, plants and the like, and do not kill mosquitoes, flies, lice and the like.",
              "Marital relations between husband and wife are forbidden. Do not talk about desire.",
              "Do not remove dirt from the body. Do not set messy hair with the fingers or a comb. Do not put oil, henna and the like in the hair.",
            ],
          },
          {
            type: "body",
            text:
              "All of these are things that were allowed before Ihram and are forbidden in the state of Ihram. Breaking them is a sin, and for its expiation (kaffarah) a \u201cbadana\u201d is wajib in one case, a \u201cdam\u201d (that is, sacrificing a goat) in some cases, and sadaqah in some cases. See a larger book for the details.",
          },
        ],
      },
      {
        id: 5,
        type: "content",
        sections: [
          { type: "heading", text: "During the Journey" },
          {
            type: "body",
            text:
              "There you go: your blessed journey towards the Haram has begun, so keep reciting the Talbiyah often during the journey. Enter Makkah al-Mu'azzamah respectfully, reciting the Talbiyah with love and longing.",
          },
          { type: "heading", text: "Arriving at the Haram Shareef" },
          {
            type: "body",
            text:
              "Put your luggage down calmly at your place of stay. If you like, rest for a while and have something to eat, then make wudu and set off for the Haram Shareef. Remember that wudu is a condition for tawaf.",
          },
          {
            type: "body",
            text:
              "Enter the Haram with full respect and reverence, putting your right foot in first, and recite this dua.",
          },
          {
            type: "arabic",
            arabic: "بِسْمِ اللّٰهِ وَالصَّلٰوةُ وَالسَّلَامُ عَلٰى رَسُوْلِ اللّٰهِ",
            translation: "In the name of Allah, and blessings and peace be upon the Prophet \uFDFA.",
          },
          {
            type: "arabic",
            arabic: "رَبِّ اغْفِرْ لِيْ ذُنُوْبِيْ وَافْتَحْ لِيْ أَبْوَابَ رَحْمَتِكَ",
            translation: "O my Lord, forgive my sins and open for me the doors of Your mercy.",
          },
          {
            type: "body",
            text:
              "Then make this intention: O Allah, for as long as I stay in this masjid, I make the intention of nafl i'tikaf for that time.",
          },
        ],
      },
      {
        id: 6,
        type: "content",
        sections: [
          { type: "heading", text: "First Sight of the Kaaba" },
          { type: "body", text: "When your eyes first fall on the Baitullah, recite this three times." },
          {
            type: "arabic",
            arabic: "اَللّٰهُ أَكْبَرُ لَا إِلٰهَ إِلَّا اللّٰهُ",
            translation: "(Allah is the Greatest. There is none worthy of worship except Allah.)",
          },
          {
            type: "body",
            text:
              "Then make dua: O Allah, whatever permissible dua I make, let it be accepted. This is the moment of acceptance, so make plenty of dua. Whether you ask in Arabic or in your own language, ask with understanding. Do not ask with memorised duas without thinking. This is a special chance for acceptance, so settle in your mind during the journey the duas you want to make. Also make dua for the friends and relatives who asked you to.",
          },
          { type: "body", text: "Make this dua as well (though it is not necessary)." },
          {
            type: "arabic_translation",
            text:
              "\u201cO Allah, whatever permissible dua I make in my life, accept it. O Allah, I ask You for Your pleasure and for Jannah, and I seek Your refuge from Your displeasure and from the Fire. O Allah, accept on my behalf all the duas that the Prophet \uFDFA made or taught on seeing the Kaaba. O Allah, make me one whose duas are accepted. O Allah, grant me good in this world and in the Hereafter, and save me from the punishment of the grave. O Allah, make me such that I become pleasing to You.\u201d",
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Tawaf",
    icon: "tawaf",
    description: "Seven rounds from the Black Stone",
    pages: [
      {
        id: 0,
        type: "chapter_cover",
        title: "Tawaf",
        subtitle: "Seven rounds around the Baitullah",
      },
      {
        id: 1,
        type: "content",
        sections: [
          { type: "heading", text: "Getting Ready for Tawaf" },
          {
            type: "body",
            text:
              "Now you are to perform Umrah. Come to the corner of the Baitullah where the Hajr-e-Aswad (Black Stone) is set.",
          },
          {
            type: "body",
            text:
              "Stand facing the Kaaba so that the whole Hajr-e-Aswad stays on your right. There used to be a black strip on the floor for this, but it has now been removed, so to do this you can take help from the green light fixed high up on the wall of the gallery directly opposite the Hajr-e-Aswad. Since the crowd is in the hundreds of thousands, getting very close to the Hajr-e-Aswad will be difficult, so stand wherever you find space in front of it. Now you have to do the following three things here.",
          },
          { type: "diagram", diagramId: "tawaf_direction" },
          {
            type: "list",
            items: [
              "Stop reciting the Talbiyah.",
              "Now do idtiba, that is, bring the sheet out from under the right armpit and put it over the left shoulder so that the right shoulder is uncovered.",
              "Make the intention of tawaf.",
            ],
          },
          { type: "heading", text: "Intention of Tawaf" },
          {
            type: "arabic_translation",
            text: "\u201cO Allah, I intend to perform the tawaf of Umrah. Make it easy for me and accept it.\u201d",
          },
        ],
      },
      {
        id: 2,
        type: "content",
        sections: [
          { type: "heading", text: "Istiqbal of the Hajr-e-Aswad" },
          {
            type: "body",
            text:
              "Now move slightly to the right so that you are exactly in line with the Hajr-e-Aswad, with your face still towards the Baitullah. Standing in front of the Hajr-e-Aswad like this is called istiqbal of the Hajr-e-Aswad. Now, reciting",
          },
          {
            type: "arabic",
            arabic: "بِسْمِ اللّٰهِ ‏ اَللّٰهُ أَكْبَرُ ‏ وَلِلّٰهِ الْحَمْدُ",
            translation: "In the name of Allah, Allah is the Greatest, and all praise is for Allah",
          },
          {
            type: "body",
            text:
              "raise your hands to your ears and let them drop, the way you raise your hands to your ears when starting salah.",
          },
          { type: "heading", text: "Istilam of the Hajr-e-Aswad" },
          {
            type: "body",
            text:
              "Now, standing right here, do istilam of the Hajr-e-Aswad. Istilam means kissing the Hajr-e-Aswad, touching it with the hand or a stick, or just pointing to it with the hand from a distance. Since perfume is applied on the Hajr-e-Aswad, in the state of Ihram neither kiss it nor touch it. However, in a nafl tawaf without Ihram, kissing and touching it is allowed.",
          },
          {
            type: "body",
            text:
              "The Hajr-e-Aswad is set into the wall of the Kaaba about four feet above the floor, which will come up to about your chest. So raise your hands to your chest with the palms facing the Hajr-e-Aswad, and while reciting Bismillahi Allahu Akbar wa Lillahil Hamd, kiss your palms.",
          },
        ],
      },
      {
        id: 3,
        type: "content",
        sections: [
          { type: "heading", text: "Starting the Tawaf" },
          {
            type: "body",
            text:
              "Now, standing where you are, turn to the right so that the Baitullah is on your left, and start the tawaf. During the tawaf keep reciting the third kalima and also make dua. No particular dua is fixed.",
          },
          { type: "heading", text: "(Third Kalima)" },
          {
            type: "arabic",
            arabic: "سُبْحَانَ اللّٰهِ وَالْحَمْدُ لِلّٰهِ وَلَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ",
            translation: "(Allah is pure. All praise is for Allah alone. There is none worthy of worship except Allah, and Allah is the Greatest.)",
          },
          {
            type: "arabic",
            arabic: "وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيْمِ",
            translation: "(The power to do good and the strength to avoid sin come only from Allah, the Exalted, the Mighty.)",
          },
          {
            type: "body",
            text:
              "Do ramal in the first three rounds of tawaf. Ramal means walking a little fast with short steps, chest out and shoulders moving, like a wrestler. This is sunnah. Ramal is not for women, however. Women walk at a normal pace. In the remaining four rounds, walking at a normal pace is sunnah.",
          },
          {
            type: "body",
            text:
              "During tawaf it is not allowed to turn your chest or back towards the Kaaba. Walk so that the Baitullah stays on the side of your left shoulder. Take special care of this. Keep your eyes ahead. Do not look towards the Kaaba.",
          },
        ],
      },
      {
        id: 4,
        type: "content",
        sections: [
          {
            type: "body",
            text:
              "In every round, when you reach the Rukn-e-Yamani, touch it with both hands or the right hand, and recite this dua until you are exactly in front of the Hajr-e-Aswad.",
          },
          {
            type: "arabic",
            arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَّفِي الْآخِرَةِ حَسَنَةً وَّقِنَا عَذَابَ النَّارِ",
            translation: "(Our Lord, grant us good in this world and good in the Hereafter, and save us from the punishment of the Fire.)",
          },
          {
            type: "arabic",
            arabic: "وَأَدْخِلْنَا الْجَنَّةَ مَعَ الْأَبْرَارِ يَا عَزِيْزُ يَا غَفَّارُ يَا رَبَّ الْعَالَمِيْنَ",
            translation: "(And admit us into Jannah with the righteous. O Mighty One. O Forgiving One. O Lord of all the worlds.)",
          },
          {
            type: "body",
            text:
              "The Rukn-e-Yamani is the name of the fourth corner of the Kaaba. It faces Yemen, which is why it is called the Rukn-e-Yamani. Since the crowd is very large, you can also pass the Rukn-e-Yamani without touching it.",
          },
          {
            type: "body",
            text:
              "I feel it is necessary to mention one important thing here. Some people hold different books in their hands during tawaf and, in every round, read different long duas in Arabic without understanding them. This is of little benefit. Think about it yourself: you do not even know what you are asking for. So try to know the meaning of whatever dua you make. It is best to recite the third kalima when you cross the Hajr-e-Aswad, and the Rabbana Atina dua when you reach the Rukn-e-Yamani. This is also sunnah.",
          },
        ],
      },
      {
        id: 5,
        type: "content",
        sections: [
          {
            type: "body",
            text:
              "After crossing the Rukn-e-Yamani, come once again exactly in front of the Hajr-e-Aswad and do the second istilam. Raise your hands as if you were really placing them on the Hajr-e-Aswad, and recite Bismillahi Allahu Akbar wa Lillahil Hamd the same way you did at the start of the first round. Complete your seven rounds like this, doing istilam at the end of every round. This makes eight istilams in all. With the seven rounds complete, your tawaf is complete.",
          },
          {
            type: "body",
            text:
              "Remember to do istilam once at the end of each round. Some people make the mistake of doing istilam many times. Also, if your wudu breaks during the first three rounds of tawaf, make wudu and start the tawaf again from the beginning. But if you have already completed the first three rounds, then make wudu and restart the tawaf from the same round in which your wudu broke. For example, if your wudu breaks in the fifth round, make wudu, start the fifth round again, and complete your tawaf.",
          },
          { type: "heading", text: "Ending Idtiba" },
          { type: "body", text: "Now cover both shoulders with the Ihram sheet." },
          { type: "heading", text: "The Multazam" },
          {
            type: "body",
            text:
              "Now come towards the Multazam. The space of 5 to 6 feet between the Hajr-e-Aswad and the door frame of the Kaaba is called the Multazam. Many prophets (AS) and companions (RA) pressed their blessed chests against the Multazam and made dua in tears. In a crowd of hundreds of thousands you will rarely get this chance, so turn your gaze towards the Multazam and make dua standing at a distance.",
          },
        ],
      },
      {
        id: 6,
        type: "content",
        sections: [
          { type: "heading", text: "Maqam-e-Ibrahim" },
          {
            type: "body",
            text:
              "Now come towards the Maqam-e-Ibrahim. The Maqam-e-Ibrahim is the historic stone on which Hazrat Ibrahim (AS) stood and began building the Kaaba. Angels brought this stone down from Jannah. By the command of Allah, this stone would rise and lower while the Baitullah was being built. The stone is kept in a glass dome in front of the Kaaba. The footprints of Hazrat Ibrahim can be seen clearly on it.",
          },
          { type: "heading", text: "Two Rak'ahs of Nafl" },
          {
            type: "body",
            text:
              "Behind the Maqam-e-Ibrahim, offer the two rak'ahs wajib-ut-tawaf so that the Maqam-e-Ibrahim comes between you and the Kaaba. But if the crowd is heavy, offer the two rak'ahs wherever you find space in Masjid al-Haram and make dua. If it is not a time for nafl prayer (for example the time of zawal, or the time after the Fajr and Asr prayers), offer the two rak'ahs later.",
          },
          { type: "heading", text: "Zamzam Water" },
          {
            type: "body",
            text:
              "Now stand facing the Qiblah, recite Bismillahir Rahmanir Raheem, and drink your fill of Zamzam with your right hand, and make this dua or read its translation.",
          },
          {
            type: "arabic",
            arabic: "اَللّٰهُمَّ إِنِّيْ أَسْأَلُكَ عِلْمًا نَّافِعًا وَّرِزْقًا وَّاسِعًا وَّشِفَاءً مِّنْ كُلِّ دَاءٍ",
            translation: "(O Allah, grant me knowledge that benefits, wide provision, and cure from every illness.)",
          },
          {
            type: "body",
            text:
              "Now do the ninth istilam of the Hajr-e-Aswad. You still have to perform two wajibs of Umrah: Sa'i, and Halq or Qasr.",
          },
        ],
      },
    ],
  },
  {
    id: 3,
    title: "Sa'i",
    icon: "sai",
    description: "Seven rounds between Safa and Marwah",
    pages: [
      {
        id: 0,
        type: "chapter_cover",
        title: "Sa'i",
        subtitle: "Between Safa and Marwah",
      },
      {
        id: 1,
        type: "content",
        sections: [
          { type: "heading", text: "Sa'i" },
          {
            type: "body",
            text:
              "Safa and Marwah are the names of two hills. Going seven rounds between these two hills is called Sa'i. Allah liked Hazrat Hajra (AS) running between Safa and Marwah in search of water so much that He made this act wajib on every Hajji and every person doing Umrah until the Day of Judgement. Both hills have now been levelled; only their marks remain. So set off towards Safa, and on reaching near Safa recite this, though it is not necessary.",
          },
          {
            type: "arabic",
            arabic: "إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللّٰهِ",
            translation: "\u201cSurely Safa and Marwah are among the signs of Allah.\u201d",
          },
          {
            type: "body",
            text:
              "Now stand facing the Baitullah so that your eyes are on it, and make the intention of Sa'i.",
          },
          { type: "diagram", diagramId: "safa_marwa" },
        ],
      },
      {
        id: 2,
        type: "content",
        sections: [
          { type: "heading", text: "Intention of Sa'i" },
          {
            type: "arabic_translation",
            text: "\u201cO Allah, I intend to perform Sa'i. Make it easy for me and accept it.\u201d",
          },
          {
            type: "body",
            text:
              "Now raise both hands to your shoulders for dua. Turn your palms towards the sky and recite this three times",
          },
          {
            type: "arabic",
            arabic: "اَللّٰهُ أَكْبَرُ لَا إِلٰهَ إِلَّا اللّٰهُ",
            translation: "\u201cAllah is the Greatest. There is none worthy of worship except Allah.\u201d",
          },
          {
            type: "body",
            text:
              "Recite the Kalima Tawheed (fourth kalima) once, recite durood shareef, and then make dua attentively for yourself and for all Muslims.",
          },
          { type: "heading", text: "Kalima Tawheed" },
          {
            type: "arabic",
            arabic: "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهٗ لَا شَرِيْكَ لَهٗ لَهُ الْمُلْكُ",
            translation: "There is none worthy of worship except Allah. He is One. He has no partner. All sovereignty is His.",
          },
          {
            type: "arabic",
            arabic: "وَلَهُ الْحَمْدُ يُحْيِيْ وَيُمِيْتُ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ",
            translation: "\u201cAnd all praise is His. He alone gives life and He alone gives death. And He has power over everything.\u201d",
          },
        ],
      },
      {
        id: 3,
        type: "content",
        sections: [
          { type: "heading", text: "Setting Off for Marwah" },
          {
            type: "body",
            text:
              "When you have finished the dua, start the first round from Safa towards Marwah and keep reciting the Kalima Tawheed. On the way you will see two green pillars, called the Milayn-e-Akhdarayn. Green tube lights also shine on them. This spot used to be low ground, which is why Hazrat Hajra (AS) walked fast here in search of water. So when roughly six arm-lengths are left before the first green pillar, start running at a moderate pace, and stop running six arm-lengths after passing the second green pillar, and make this dua.",
          },
          {
            type: "arabic",
            arabic: "رَبِّ اغْفِرْ وَارْحَمْ إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ",
            translation: "\u201cO my Lord, forgive me and have mercy. Surely You are the Mighty, the Most Generous.\u201d",
          },
          {
            type: "body",
            text:
              "Remember that only men run between these two green pillars; women walk at their normal pace. In this way, on reaching Marwah, face the Baitullah and move slightly to the right, standing where you do not get in the way of others coming and going. Now repeat the same dhikr and dua you made on Safa. This completes one round of your Sa'i.",
          },
          {
            type: "body",
            text:
              "Six more rounds are to be done the same way. Going from here to Safa completes two rounds, and reaching Marwah again from Safa makes three rounds. The last, seventh round ends at Marwah. Make plenty of dua at the end of every round, because duas are accepted here. With that, your Sa'i is complete.",
          },
          {
            type: "body",
            text:
              "Remember that if your wudu breaks during Sa'i, do not go to make wudu; complete the Sa'i instead. Wudu is not necessary for Sa'i, though it is sunnah. For tawaf, however, wudu is necessary.",
          },
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Halq & Qasr",
    icon: "halq",
    description: "Shaving or cutting the hair",
    pages: [
      {
        id: 0,
        type: "chapter_cover",
        title: "Halq & Qasr",
        subtitle: "Umrah complete",
      },
      {
        id: 1,
        type: "content",
        sections: [
          { type: "heading", text: "Halq and Qasr" },
          {
            type: "body",
            text:
              "Shaving the hair of the head is called halq, and cutting the hair of the head is called qasr. So now shave the hair of the whole head or get qasr done. If you get qasr done, make fully sure that the hair of the whole head has been cut by the length of one finger joint, because cutting hair by one finger joint is wajib, and shaving the whole head is sunnah. If someone's hair is already shorter than one finger joint, getting halq done is better.",
          },
          {
            type: "body",
            text:
              "The Prophet \uFDFA made dua: \u201cO Allah, forgive those who shave their heads.\u201d When shaving the head, take care that scented soap or shampoo does not touch the head.",
          },
          {
            type: "body",
            text:
              "Shaving the head is not allowed for women. Their ruling is to hold the whole braid, or split it into three parts (right, left and back), and have the hair cut by the length of one finger joint or a little more by their mahram or by another woman, or cut it themselves. Women should keep in mind to hold the braid, leave out the thin part at the very end, and have hair cut equal to one finger joint or a little more. This way, when women get qasr done for the first time, the hair of their head will be cut by about one finger's length.",
          },
          { type: "divider" },
          {
            type: "body",
            text:
              "There you go! Alhamdulillah, your Umrah is complete. Mubarak. Now take off the Ihram and put on normal clothes. All the restrictions of Ihram on you have now ended. May Allah Ta'ala accept your Umrah and accept my writing. (Ameen)",
          },
        ],
      },
      {
        id: 2,
        type: "content",
        sections: [
          { type: "heading", text: "A Humble Request" },
          {
            type: "body",
            text:
              "If you feel that reading these notes about Umrah made performing Umrah quite a bit easier for you, then I request you to remember this humble servant in your duas, and if possible, do one nafl tawaf in my name, that is, gift me the reward of one nafl tawaf.",
          },
          { type: "arabic_translation", text: "Hoping for your duas\nNadeem Shafi" },
          { type: "divider" },
          { type: "heading", text: "Places Where Duas Are Accepted" },
          {
            type: "body",
            text:
              "In Makkah al-Mukarramah, dua is accepted everywhere, but the following places are more important.",
          },
          {
            type: "list",
            items: [
              "When your eyes first fall on the Kaaba.",
              "During tawaf.",
              "In front of the Hajr-e-Aswad.",
              "At the Multazam.",
              "In the Hateem.",
              "Under the Meezab-e-Rahmat (the rain spout on the roof of the Kaaba).",
              "Near the Maqam-e-Ibrahim.",
              "At the well of Zamzam.",
              "On Safa and Marwah.",
              "While doing the rounds between Safa and Marwah.",
              "In Mina, near the Jamarat and in Masjid al-Khayf.",
              "In the plain of Arafat.",
              "On the night of Muzdalifah.",
              "Every place from which the Kaaba can be seen.",
            ],
          },
          { type: "heading", text: "Nafl Tawaf" },
          {
            type: "body",
            text:
              "Doing tawaf often is without doubt highly virtuous, and it is an act of worship that cannot be done in your own homeland.",
          },
        ],
      },
    ],
  },
];
