import type { DuaCategory } from './types';

export const duaCategories: DuaCategory[] = [
  {
    slug: 'morning-evening',
    name: 'Morning & Evening',
    description: 'Supplications to be recited in the morning and evening for protection and blessings.',
    duas: [
      {
        id: 1,
        category: 'Morning & Evening',
        arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
        translation: 'We have reached the morning, and the dominion belongs to Allah, and all praise is for Allah. There is no god but Allah, alone, without a partner. To Him belongs the dominion, and to Him is all praise, and He is over all things competent.',
        transliteration: 'Aṣbaḥnā wa aṣbaḥal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illallāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu, wa huwa ʿalā kulli shayʾin qadīr.',
        reference: 'Sahih Muslim',
      },
      {
        id: 2,
        category: 'Morning & Evening',
        arabic: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.',
        translation: 'O Allah, by You we have reached the morning, and by You we have reached the evening, by You we live and by You we die, and to You is the resurrection.',
        transliteration: 'Allāhumma bika aṣbaḥnā, wa bika amsaynā, wa bika naḥyā, wa bika namūt, wa ilaykan-nushūr.',
        reference: 'Jami` at-Tirmidhi',
      },
    ],
  },
  {
    slug: 'forgiveness',
    name: 'Forgiveness',
    description: 'Supplications seeking forgiveness from Allah for sins and shortcomings.',
    duas: [
      {
        id: 3,
        category: 'Forgiveness',
        arabic: 'أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيَّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ.',
        translation: 'I seek the forgiveness of Allah, whom there is none worthy of worship except Him, the Living, the Eternal, and I repent to Him.',
        transliteration: 'Astaghfirullāh-alladhī lā ilāha illā huwal-Ḥayyul-Qayyūm, wa atūbu ilayh.',
        reference: 'Sunan Abi Dawood',
      },
      {
        id: 4,
        category: 'Forgiveness',
        arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّa أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ.',
        translation: 'O Allah, You are my Lord, there is no god but You. You created me and I am Your slave, and I am upon Your covenant and Your promise as much as I am able.',
        transliteration: 'Allāhumma anta Rabbī lā ilāha illā Anta, khalaqtanī wa anā ʿabduka, wa anā ʿalā ʿahdika wa waʿdika mas-taṭaʿt.',
        reference: 'Sahih al-Bukhari',
      },
    ],
  },
  {
    slug: 'quranic-duas',
    name: 'Quranic Duas',
    description: 'Powerful supplications mentioned in the Holy Quran.',
    duas: [
      {
        id: 5,
        category: 'Quranic Duas',
        arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.',
        translation: 'Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire.',
        transliteration: 'Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ʿadhāban-nār.',
        reference: 'Quran 2:201',
      },
      {
        id: 6,
        category: 'Quranic Duas',
        arabic: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ.',
        translation: 'My Lord, make me an establisher of prayer, and [many] from my descendants. Our Lord, and accept my supplication.',
        transliteration: 'Rabbi-jʿalnī muqīmaṣ-ṣalāti wa min dhurriyyatī, Rabbanā wa taqabbal duʿāʾ.',
        reference: 'Quran 14:40',
      },
    ],
  },
];
