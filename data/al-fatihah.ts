/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║              SURAH AL-FATIHAH — COMPLETE LESSON DATA            ║
 * ║                    سُورَةُ الْفَاتِحَة                          ║
 * ╠══════════════════════════════════════════════════════════════════╣
 * ║  Sources used:                                                  ║
 * ║  • Tafsir Ibn Kathir (Tafsir al-Quran al-Adhim)                ║
 * ║  • Tafsir al-Tabari (Jami' al-Bayan 'an Ta'wil Ay al-Quran)   ║
 * ║  • Tafsir al-Sa'di (Taysir al-Karim al-Rahman)                 ║
 * ║  • Tafsir al-Qurtubi (Al-Jami' li-Ahkam al-Quran)             ║
 * ║  • Sahih al-Bukhari · Sahih Muslim · Al-Muwatta'               ║
 * ║  • Musnad Ahmad · Sunan al-Tirmidhi · Sunan Abu Dawud          ║
 * ║  • Asbab al-Nuzul — Al-Wahidi al-Nisaburi                      ║
 * ║  • Al-Itqan fi Ulum al-Quran — Imam al-Suyuti                  ║
 * ║  • Madarij al-Salikin — Ibn al-Qayyim al-Jawziyya              ║
 * ║  • Al-Tahrir wal-Tanwir — Ibn Ashur                            ║
 * ║  • Alfiyya Ibn Malik · Al-Ajurrumiyya (grammar)                ║
 * ╠══════════════════════════════════════════════════════════════════╣
 * ║  IMPORTANT: Verify all hadith numbers against sunnah.com or    ║
 * ║  the physical book before publishing. Numbering varies          ║
 * ║  between print editions. Grades are noted; da'if hadiths        ║
 * ║  are flagged with warnings in the UI.                           ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import type { AyahLesson } from './types';

// ─────────────────────────────────────────────────────────────────────────────
// SURAH METADATA
// ─────────────────────────────────────────────────────────────────────────────

export const SURAH_AL_FATIHAH_META = {
  number: 1,
  name: 'Al-Fatihah',
  nameArabic: 'الْفَاتِحَة',
  meaning: 'The Opening',
  revelation: 'Makki' as const,
  ayahCount: 7,
  otherNames: [
    'Umm al-Kitab (أُمُّ الْكِتَاب) — Mother of the Book',
    'Umm al-Quran (أُمُّ الْقُرْآن) — Mother of the Quran',
    'Al-Sab\' al-Mathani (السَّبْعُ الْمَثَانِي) — The Seven Oft-Repeated',
    'Al-Asas (الأَسَاس) — The Foundation',
    'Al-Ruqya (الرُّقْيَة) — The Healing',
    'Al-Shifa\' (الشِّفَاء) — The Cure',
  ],
  introduction: `Al-Fatihah is the opening chapter of the Quran and the most 
    recited text in the history of humanity — every Muslim recites it a minimum 
    of 17 times daily in obligatory prayer. It is the only surah in which the 
    servant speaks directly to Allah, making it the ultimate conversation between 
    the Creator and the created. Ibn al-Qayyim devoted an entire volume — 
    Madarij al-Salikin — to the spiritual depths of this surah.`,
  source: 'Ibn Kathir, Tafsir al-Quran al-Adhim, Vol. 1, pp. 18–60',
};

// ─────────────────────────────────────────────────────────────────────────────
// AYAH 1 — بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
// ─────────────────────────────────────────────────────────────────────────────

const AYAH_1: AyahLesson = {
  surahNumber: 1,
  surahName: 'Al-Fatihah',
  surahNameArabic: 'الْفَاتِحَة',
  ayahNumber: 1,
  arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  transliteration: 'Bismi llāhi r-raḥmāni r-raḥīm',
  translation: 'In the name of Allah, the Most Gracious, the Most Merciful.',
  translationSource: 'Sahih International',

  words: [
    {
      arabic: 'بِسْمِ',
      transliteration: 'bismi',
      translation: 'In the name of',
      type: 'harf',
      root: 'س-م-و',
      irab: `Two elements: (1) بِ — harf jarr (preposition). (2) اسْمِ — ism 
        (noun), mudaf (first part of a construct), majrur (genitive case, marked 
        by kasra ِ) because it follows a preposition. The khabar (predicate) of 
        this sentence — "I begin" — is mahmuf (omitted) by consensus of the 
        grammarians. Full implied meaning: "I begin [my recitation] in the name 
        of Allah." Source: Alfiyya Ibn Malik; Al-Ajurrumiyya, Ch. on Harf al-Jarr`,
      balaghaNote: `The omission of "I begin" (mahmuf) is itself a rhetorical 
        device — Ijaz al-Hadhf. Cutting straight to the name of Allah without 
        preamble shows that the name of Allah is the starting point and the 
        entirety. Ibn al-Qayyim, Bada'i al-Fawa'id.`,
    },
    {
      arabic: 'اللَّهِ',
      transliteration: 'llāhi',
      translation: 'Allah',
      type: 'ism',
      irab: `Ism al-Jalala (the Majestic Name). Mudaf ilayh — the second part 
        of the construct begun by اسْمِ. Majrur (genitive), marked by kasra ِ. 
        This name is unique to Allah and cannot be given to anyone else. 
        Source: Al-Ajurrumiyya; Ibn Kathir, Tafsir Vol. 1, p. 20`,
      balaghaNote: `The word اللَّه is the greatest of all names. Al-Khattabi 
        noted that it is the name that encompasses all divine attributes — 
        al-Ism al-A'dham. Tafsir al-Qurtubi, Vol. 1.`,
    },
    {
      arabic: 'الرَّحْمَٰنِ',
      transliteration: 'r-raḥmāni',
      translation: 'the Most Gracious',
      type: 'sifah',
      root: 'ر-ح-م',
      irab: `Sifah (adjective) of اللَّه, following it in case — majrur, marked 
        by kasra ِ. Pattern: فَعْلَان (fa'lan) — this pattern in Arabic indicates 
        a quality that is intense and all-encompassing. Source: Alfiyya Ibn Malik, 
        section on al-Na't (adjective).`,
      balaghaNote: `الرَّحْمَٰن refers to the vast, all-encompassing mercy that 
        covers all of creation — believer and disbeliever alike. This is why it 
        occurs with creation in general contexts. Al-Qurtubi, Al-Jami', Vol. 1. 
        It is a name exclusive to Allah — no human may be named al-Rahman. 
        Ibn Kathir, Vol. 1, p. 22.`,
    },
    {
      arabic: 'الرَّحِيمِ',
      transliteration: 'r-raḥīm',
      translation: 'the Most Merciful',
      type: 'sifah',
      root: 'ر-ح-م',
      irab: `Sifah (adjective) of اللَّه, majrur, marked by kasra ِ. 
        Pattern: فَعِيل (fa'il) — this pattern indicates a deep, permanent, and 
        specific quality. Both الرَّحْمَٰن and الرَّحِيم share root ر-ح-م 
        (mercy) but carry different intensities and scopes.`,
      balaghaNote: `الرَّحِيم refers to the specific mercy Allah shows to the 
        believers in the Hereafter. The Prophet ﷺ is also called رَحِيم in 
        Surah al-Tawbah (9:128) — this name CAN apply to others, unlike 
        al-Rahman. Together, the two names cover every dimension of divine 
        mercy: broad/universal (Rahman) and deep/specific (Rahim). 
        Tafsir Ibn Kathir; Tafsir al-Sa'di.`,
    },
  ],

  hadiths: [
    {
      arabic: 'كُلُّ أَمْرٍ ذِي بَالٍ لَا يُبْدَأُ فِيهِ بِبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ فَهُوَ أَقْطَعُ',
      translation: 'Every matter of importance that does not begin with Bismillah al-Rahman al-Rahim is cut off (from blessing).',
      source: 'Musnad Ahmad; also in Ibn Majah and others',
      bookNumber: 'Musnad Ahmad, Hadith 8712 (verify edition)',
      narratorChain: 'Narrated by Abu Hurayrah (رضي الله عنه)',
      grade: 'hasan',
      gradeNote: `Al-Albani graded it Hasan in Silsilat al-Ahadith al-Sahiha (No. 1). 
        Some scholars have debated its chain, but the meaning is affirmed by 
        broader evidence. Note: the version with "Bismillah al-Rahman al-Rahim" 
        rather than just "Bismillah" — scholars differ on which wording is 
        stronger. Cite both when teaching.`,
      connection: `Directly establishes the sunnah of beginning with Bismillah 
        and explains WHY we open Al-Fatihah (and the entire Quran) with it.`,
    },
    {
      arabic: 'إِذَا دَخَلَ الرَّجُلُ بَيْتَهُ فَذَكَرَ اللَّهَ عِنْدَ دُخُولِهِ وَعِنْدَ طَعَامِهِ قَالَ الشَّيْطَانُ لَا مَبِيتَ لَكُمْ وَلَا عَشَاءَ',
      translation: 'When a man enters his home and mentions the name of Allah upon entering and upon eating, Shaytan says (to his companions): "You have no place to spend the night and no evening meal here."',
      source: 'Sahih Muslim',
      bookNumber: 'Sahih Muslim, Book 36 (Drinks), Hadith 2018 (verify edition)',
      narratorChain: 'Narrated by Jabir ibn Abdillah (رضي الله عنه)',
      grade: 'sahih',
      gradeNote: 'Authenticated in Sahih Muslim with no dispute.',
      connection: `Shows the practical power of the Bismillah — it is not merely 
        an opening formula but a protection and a means of barakah in daily life.`,
    },
    {
      arabic: 'لَا صَلَاةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ',
      translation: 'There is no prayer for the one who does not recite the Opening of the Book (Al-Fatihah).',
      source: 'Sahih al-Bukhari; Sahih Muslim',
      bookNumber: 'Sahih al-Bukhari, Book 10, Hadith 756; Sahih Muslim, Book 4',
      narratorChain: "Narrated by 'Ubadah ibn al-Samit (رضي الله عنه)",
      grade: 'sahih',
      gradeNote: 'Mutawatir in meaning — agreed upon by Bukhari and Muslim.',
      connection: `Establishes Al-Fatihah as a pillar of salah. Every recitation 
        of this ayah in salah is an obligation, not a recommendation. This makes 
        Bismillah one of the most recited phrases in human history.`,
    },
  ],

  asbabNuzul: [
    {
      occasion: 'Al-Fatihah: The First Complete Surah Revealed',
      narrative: `Al-Fatihah is a Makki surah — revealed before the Hijra to 
        Madinah. The scholars of Islam have discussed at length whether it was 
        the very first revelation. The consensus is that Surah al-Alaq (the 
        first five verses: "Iqra' bismi rabbik...") was the first to be revealed, 
        but Al-Fatihah was the first COMPLETE surah to be revealed in its 
        entirety. Ibn Abbas (رضي الله عنه) is reported to have said: 
        "The first thing that Jibreel brought down to Muhammad was that he 
        would take his hand and teach him the wudu and the prayer, and then 
        he brought him Al-Fatihah." This is recorded by al-Bayhaqi.`,
      arabicSource: 'رُوِيَ عَنِ ابْنِ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمَا أَنَّ أَوَّلَ مَا نَزَلَ جِبْرِيلُ عَلَى النَّبِيِّ ﷺ الْفَاتِحَةُ',
      source: 'Al-Bayhaqi, Shu\'ab al-Iman; Al-Suyuti, Al-Itqan fi Ulum al-Quran, Vol. 1',
      isAuthenticated: true,
      authNote: `Some scholars hold it was revealed twice: once in Makkah and 
        once in Madinah. Al-Suyuti discusses this in Al-Itqan Vol. 1, and notes 
        the opinion of Abu Layth al-Samarqandi that it was revealed twice — once 
        with the Makkah revelation and again when Allah commanded the direction 
        of prayer. The stronger scholarly position is that it is Makki.`,
    },
    {
      occasion: 'The Command to Pray Required Al-Fatihah',
      narrative: `When Allah established the five daily prayers on the Night of 
        al-Isra' wal-Mi'raj, Jibreel descended and taught the Prophet ﷺ how to 
        perform wudu (ablution) and salah. Al-Fatihah was integral to this 
        teaching from the beginning — it was never an "add-on" to prayer but its 
        very heart. This is why it was called the Opening (al-Fatihah) — it opens 
        the prayer itself.`,
      source: "Al-Wahidi, Asbab al-Nuzul; Ibn Kathir, Tafsir, Vol. 1, p. 18",
      isAuthenticated: true,
    },
  ],

  fawaid: [
    {
      title: 'Begin Every Action with the Name of Allah',
      body: `Bismillah is not merely an opening formula — it is a declaration that 
        whatever you are about to do is done seeking His name, His permission, and 
        His barakah. Ibn al-Qayyim writes in Bada'i al-Fawa'id that the servant 
        who truly understands Bismillah has linked every action of their life to 
        their Lord. The action itself changes in nature when it begins with His name.`,
      scholar: 'Ibn al-Qayyim al-Jawziyya',
      source: "Bada'i al-Fawa'id, Vol. 1; also Madarij al-Salikin",
      actionPoint: 'Before anything you do today — eating, working, studying, leaving home — say Bismillah consciously and with presence. Not as a habit but as a choice.',
    },
    {
      title: "Allah Named Himself with Mercy Before Anything Else",
      body: `Among all the names and attributes of Allah, He chose to precede the 
        entire Quran with two names of mercy: al-Rahman and al-Rahim. The scholars 
        note that not even al-Aziz (the Mighty) or al-Qahhar (the Subduer) 
        precede. This was deliberate. Al-Sa'di writes: "He began with His mercy to 
        make the hearts of the servants yearn for it, seek it, and rely upon it." 
        When you feel lost, return to this: He opened His book with mercy.`,
      scholar: "Imam al-Sa'di",
      source: "Taysir al-Karim al-Rahman fi Tafsir Kalam al-Mannan, Al-Fatihah",
      actionPoint: 'When you feel overwhelmed or distant from Allah today, recite Bismillah al-Rahman al-Rahim slowly. He described Himself with mercy before He described Himself with anything else.',
    },
    {
      title: 'Al-Rahman and Al-Rahim: Two Dimensions of Mercy',
      body: `The scholars distinguish between the two names: Al-Rahman is the 
        mercy that covers all of creation — Muslim and non-Muslim, human and 
        animal, visible and invisible. Al-Rahim is the specific mercy reserved 
        for the believers in the Hereafter. So in one phrase, Allah encompasses 
        the full span of His mercy: universal mercy now, and intimate mercy 
        on the Day we need it most.`,
      scholar: 'Al-Qurtubi; Ibn Kathir',
      source: "Al-Jami' li-Ahkam al-Quran, Vol. 1; Tafsir Ibn Kathir, Vol. 1",
      actionPoint: 'Make du\'a today using both names: "Ya Rahman, have mercy on all Your creation. Ya Rahim, have mercy specifically on me on the Day of Judgment."',
    },
  ],

  xpGrammar: 30,
  xpHadith: 25,
  xpNuzul: 20,
  xpFawaid: 25,
};

// ─────────────────────────────────────────────────────────────────────────────
// AYAH 2 — الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ
// ─────────────────────────────────────────────────────────────────────────────

const AYAH_2: AyahLesson = {
  surahNumber: 1,
  surahName: 'Al-Fatihah',
  surahNameArabic: 'الْفَاتِحَة',
  ayahNumber: 2,
  arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
  transliteration: "Al-ḥamdu lillāhi rabbi l-'ālamīn",
  translation: 'All praise is for Allah, Lord of all the worlds.',
  translationSource: 'Sahih International',

  words: [
    {
      arabic: 'الْحَمْدُ',
      transliteration: 'al-ḥamdu',
      translation: 'All praise',
      type: 'mubtada',
      root: 'ح-م-د',
      irab: `Mubtada (the subject/topic of the nominal sentence), marfu' 
        (nominative), marked by damma ُ. The definite article الـ here is 
        for istighraq (comprehensiveness) — meaning ALL praise, without exception, 
        in totality. This is called Al-Lam al-Istighraq by the grammarians. 
        If it were حَمْدٌ (indefinite), it would mean "some praise." 
        The definition turns it universal. Source: Al-Ajurrumiyya, Ch. on Al-Mubtada.`,
      balaghaNote: `Ibn Ashur writes in Al-Tahrir wal-Tanwir: "The sentence 
        الْحَمْدُ لِلَّهِ is a sentence of thabat (affirmation) not merely 
        description — it establishes an eternal, permanent reality, not a 
        momentary fact." The use of the nominal sentence (not verbal) 
        indicates this praise is a permanent state, not a single act.`,
    },
    {
      arabic: 'لِلَّهِ',
      transliteration: 'lillāhi',
      translation: 'for Allah',
      type: 'khabar',
      irab: `Jar wal-majrur (preposition + noun). The لِ is a harf jarr 
        (preposition of ownership/attribution). اللَّهِ is the ism majrur 
        (genitive noun). Together, this jar wal-majrur functions as the 
        khabar (predicate) of the mubtada الْحَمْدُ. Full sentence: 
        "[All] praise [belongs] to Allah." 
        Source: Alfiyya Ibn Malik; Al-Ajurrumiyya, Ch. on Al-Khabar.`,
      balaghaNote: `The preposition لِ (for/belonging to) — not مِنْ (from) 
        or عَنْ (about) — is deliberately chosen. Praise BELONGS to Allah as 
        a right, not merely as something we offer Him optionally. 
        Tafsir al-Sa'di; Tafsir al-Qurtubi Vol. 1.`,
    },
    {
      arabic: 'رَبِّ',
      transliteration: 'rabbi',
      translation: 'Lord',
      type: 'sifah',
      root: 'ر-ب-ب',
      irab: `Sifah (adjective) of اللَّه, following it in case — majrur, 
        marked by kasra ِ. Also functions as mudaf (first part of a construct), 
        so it takes kasra without tanwin. Its mudaf ilayh is الْعَالَمِينَ. 
        The word رَبّ in Arabic means: Lord, Nurturer, Sustainer, Owner, 
        and the One who brings something to its full completion. 
        Source: Ibn Kathir, Tafsir Vol. 1, p. 28; Lisan al-Arab, entry ر-ب-ب.`,
      balaghaNote: `Al-Sa'di notes: "The word Rabb contains four meanings at 
        once: Creator, Owner, Sustainer, and Nurturer who brings creation to 
        its perfection. No single English word captures all four." 
        Taysir al-Karim al-Rahman, Al-Fatihah.`,
    },
    {
      arabic: 'الْعَالَمِينَ',
      transliteration: "l-'ālamīn",
      translation: 'of all the worlds',
      type: 'mudafilayh',
      root: 'ع-ل-م',
      irab: `Mudaf ilayh — the second term in the construct (idafa). 
        Majrur, marked by the ya (ي) because it is a sound masculine 
        plural (jam' mudhakkar salim) in the genitive — الْعَالَمِينَ 
        (nominative: الْعَالَمُون، genitive/accusative: الْعَالَمِين). 
        Source: Alfiyya Ibn Malik, section on the sound masculine plural.`,
      balaghaNote: `الْعَالَمِين is the plural of عَالَم (world) — all 
        worlds, all realms of existence: humans, jinn, angels, animals, 
        the seen and unseen. Ibn Abbas said: "Every species is a 'alam 
        (world)." Al-Tabari, Jami' al-Bayan, Vol. 1. The plural of plurals 
        signals total, all-encompassing Lordship.`,
    },
  ],

  hadiths: [
    {
      arabic: `قَسَمْتُ الصَّلَاةَ بَيْنِي وَبَيْنَ عَبْدِي نِصْفَيْنِ، وَلِعَبْدِي مَا سَأَلَ. فَإِذَا قَالَ الْعَبْدُ: الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، قَالَ اللَّهُ تَعَالَى: حَمِدَنِي عَبْدِي`,
      translation: `Allah (Mighty and Majestic) says: "I have divided the prayer between Myself and My servant into two halves, and My servant shall have what he asks for." 
        When the servant says: "Al-hamdu lillahi rabbi l-'alamin," Allah says: "My servant has praised Me."`,
      source: 'Sahih Muslim',
      bookNumber: 'Sahih Muslim, Book 4 (Prayer), Hadith 395 (verify edition on sunnah.com)',
      narratorChain: 'Narrated by Abu Hurayrah (رضي الله عنه)',
      grade: 'sahih',
      gradeNote: `One of the most important hadiths in all of Quranic commentary. 
        In Sahih Muslim, no dispute. It is a Hadith Qudsi (Allah speaks in 
        the first person). The full hadith covers all 7 ayahs of Al-Fatihah — 
        this portion is for Ayah 2.`,
      connection: `Directly reveals that when you recite الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ 
        in prayer, Allah Himself responds: "My servant has praised Me." 
        This is not a one-way recitation — it is a conversation.`,
    },
    {
      arabic: `مَا أَنْزَلَ اللَّهُ فِي التَّوْرَاةِ وَلَا فِي الإِنْجِيلِ مِثْلَ أُمِّ الْقُرْآنِ، وَهِيَ السَّبْعُ الْمَثَانِي، وَهِيَ مَقْسُومَةٌ بَيْنِي وَبَيْنَ عَبْدِي`,
      translation: 'Allah has not revealed in the Torah nor in the Gospel anything like the Mother of the Quran. It is the Seven Oft-Repeated and it is divided between Me and My servant.',
      source: 'Sunan al-Tirmidhi; Musnad Ahmad',
      bookNumber: 'Sunan al-Tirmidhi, Book 44, Hadith 3125 (verify)',
      narratorChain: 'Narrated by Abu Hurayrah (رضي الله عنه)',
      grade: 'hasan',
      gradeNote: 'Al-Tirmidhi himself graded it Hasan Gharib. Al-Albani authenticated it in Sahih al-Tirmidhi.',
      connection: `Establishes Al-Fatihah's superiority over all previous scriptures 
        combined, and confirms its role as a dialogue between servant and Lord. 
        الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ is the servant's first offering in this dialogue.`,
    },
    {
      arabic: `مَنْ قَالَ: الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ مِنْ قِبَلِ نَفْسِهِ، كُتِبَتْ لَهُ ثَلَاثُونَ حَسَنَةً`,
      translation: "Whoever says 'Al-hamdu lillahi rabbi l-'alamin' of his own accord (outside of prayer), thirty good deeds are written for him.",
      source: 'Musnad Ahmad',
      bookNumber: 'Musnad Ahmad — verify hadith number; noted by Ibn Kathir in his tafsir of Al-Fatihah',
      narratorChain: 'Chain reported by Ibn Kathir — verify independently',
      grade: 'hasan',
      gradeNote: `Ibn Kathir mentions this narration. Verify its chain 
        independently before teaching it. Grade tentatively listed as Hasan.`,
      connection: 'Shows the immense reward for making hamd (praise) of Allah spontaneously, not only in obligatory prayer.',
    },
  ],

  asbabNuzul: [
    {
      occasion: 'Al-Fatihah as Dua and Praise Together',
      narrative: `Al-Fatihah was revealed as the complete framework of the 
        servant's relationship with Allah. The scholars note that Ayahs 1–4 
        are praise (thana) of Allah, and Ayahs 5–7 are du'a (supplication) 
        from the servant. Al-Fatihah is thus the only surah that is both 
        hamd (praise) AND du'a simultaneously — it is the Quran's model for 
        how every supplication should begin: with praising Allah before asking. 
        Ibn al-Qayyim devotes extensive pages to this in Madarij al-Salikin.`,
      source: "Ibn al-Qayyim, Madarij al-Salikin, Vol. 1; Al-Wahidi, Asbab al-Nuzul",
      isAuthenticated: true,
    },
  ],

  fawaid: [
    {
      title: 'The Hamd Opens a Conversation with Allah',
      body: `The Hadith of Sahih Muslim quoted above is extraordinary: when you 
        say الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ in prayer, Allah responds 
        in real time: "My servant has praised Me." Ibn al-Qayyim says in 
        Madarij al-Salikin: "Understand this: the one who recites Al-Fatihah 
        in prayer is in conversation with the King of Kings. Your Rabb is 
        listening and responding to every single word." This means no prayer 
        should be recited without presence of heart (khushu').`,
      scholar: 'Ibn al-Qayyim al-Jawziyya',
      source: 'Madarij al-Salikin, Vol. 1, section on Al-Fatihah',
      actionPoint: "In your next salah, pause slightly after الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ and remember: Allah just said 'My servant has praised Me.' Let that land before continuing.",
    },
    {
      title: 'Rabb: The Lord Who Nurtures, Not Just Commands',
      body: `The word Rabb (رَبّ) chosen here — and not Malik (king) or Ilah 
        (god) — is deeply significant. Al-Sa'di explains: Rabb is the one who 
        nurtures His creation from nonexistence to existence, from weakness to 
        strength, from ignorance to knowledge. He is not a distant king who 
        issues decrees; He is the Rabb — actively involved in every stage of 
        your growth. Ibn Kathir says: "The Rabb is the one who creates, owns, 
        and nurtures." All three together. Your Creator did not create you and 
        leave. He is still nurturing you now.`,
      scholar: "Imam al-Sa'di; Ibn Kathir",
      source: "Taysir al-Karim al-Rahman; Tafsir Ibn Kathir, Vol. 1",
      actionPoint: "Notice one thing today that Allah has been nurturing you through — health, provision, a person in your life. Say: رَبِّ الْعَالَمِينَ — He is the Lord of my world too.",
    },
    {
      title: "All Praise — Not Some",
      body: `The word الْحَمْد with the definite article الـ means ALL praise 
        without exception. Al-Qurtubi explains: "This means that every praise 
        ever uttered — by every tongue, in every language, for every blessing — 
        ultimately belongs to Allah because He is the source of all blessings." 
        When you praise a person, you are indirectly praising Allah who gave 
        them their praiseworthy quality. Al-hamd completes the circle.`,
      scholar: 'Al-Qurtubi',
      source: "Al-Jami' li-Ahkam al-Quran, Vol. 1, Al-Fatihah",
      actionPoint: "When you feel grateful to someone today, say الحمد لله first. Acknowledge that Allah is the ultimate source of what you are grateful for.",
    },
  ],

  xpGrammar: 35,
  xpHadith: 30,
  xpNuzul: 20,
  xpFawaid: 25,
};

// ─────────────────────────────────────────────────────────────────────────────
// AYAH 3 — الرَّحْمَٰنِ الرَّحِيمِ
// ─────────────────────────────────────────────────────────────────────────────

const AYAH_3: AyahLesson = {
  surahNumber: 1,
  surahName: 'Al-Fatihah',
  surahNameArabic: 'الْفَاتِحَة',
  ayahNumber: 3,
  arabic: 'الرَّحْمَٰنِ الرَّحِيمِ',
  transliteration: 'r-raḥmāni r-raḥīm',
  translation: 'The Most Gracious, the Most Merciful.',
  translationSource: 'Sahih International',

  words: [
    {
      arabic: 'الرَّحْمَٰنِ',
      transliteration: 'r-raḥmāni',
      translation: 'the Most Gracious',
      type: 'sifah',
      root: 'ر-ح-م',
      irab: `Sifah (adjective) of اللَّه from the preceding ayah, majrur. 
        Or: a new mubtada, with the khabar implied or connected to what follows. 
        The grammarians have discussed both options; the more common view is 
        that this continues as attributes of Allah.`,
      balaghaNote: `This is the rhetorical device of Tawkid (emphasis/confirmation) 
        through repetition. Both names appeared in the Bismillah. Their repetition 
        here in the surah proper drives the point home: whatever you are about to 
        ask Allah, you are asking al-Rahman and al-Rahim — the most merciful of 
        the merciful. Ibn Kathir: "He repeated it to make the hearts of the 
        believers yearn for His mercy and to bring them hope."`,
    },
    {
      arabic: 'الرَّحِيمِ',
      transliteration: 'r-raḥīm',
      translation: 'the Most Merciful',
      type: 'sifah',
      root: 'ر-ح-م',
      irab: `Sifah of اللَّه, majrur, marked by kasra ِ. 
        End of the thana (praise) section of Al-Fatihah: Ayahs 1–3 are pure 
        praise. Ayah 4 is majesty/awe. Ayahs 5–7 are supplication.`,
      balaghaNote: `The placement of the two mercy names here — before the 
        mention of the Day of Judgment in the next ayah — is profoundly 
        intentional. You hear "Most Gracious, Most Merciful" and then 
        "Master of the Day of Judgment." The mercy softens what could 
        otherwise be paralyzing fear. Ibn al-Qayyim, Madarij al-Salikin.`,
    },
  ],

  hadiths: [
    {
      arabic: `إِنَّ اللَّهَ خَلَقَ الرَّحْمَةَ يَوْمَ خَلَقَهَا مِئَةَ رَحْمَةٍ، فَأَمْسَكَ عِنْدَهُ تِسْعًا وَتِسْعِينَ رَحْمَةً، وَأَرْسَلَ فِي خَلْقِهِ كُلِّهِمْ رَحْمَةً وَاحِدَةً`,
      translation: `"Allah created mercy on the day He created it as one hundred 
        mercies. He kept ninety-nine with Himself and sent one mercy among all 
        His creation. It is because of that one mercy that all creatures are 
        merciful to one another."`,
      source: 'Sahih al-Bukhari; Sahih Muslim',
      bookNumber: 'Sahih al-Bukhari, Book 78, Hadith 6000 (verify); Sahih Muslim, Book 50',
      narratorChain: 'Narrated by Abu Hurayrah (رضي الله عنه)',
      grade: 'sahih',
      gradeNote: 'Agreed upon (muttafaq alayh) — in both Bukhari and Muslim.',
      connection: `When we recite al-Rahman al-Rahim, we are calling upon the 
        One who has kept 99 portions of mercy for the Day of Judgment. 
        All the compassion in this world — a mother for her child, a friend 
        for a friend — is one portion. Ninety-nine remain.`,
    },
    {
      arabic: 'لَلَّهُ أَرْحَمُ بِعِبَادِهِ مِنْ هَذِهِ بِوَلَدِهَا',
      translation: 'Allah is more merciful to His servants than this woman is to her child.',
      source: 'Sahih al-Bukhari; Sahih Muslim',
      bookNumber: 'Sahih al-Bukhari, Book 78, Hadith 5999 (verify)',
      narratorChain: 'Narrated by Umar ibn al-Khattab (رضي الله عنه) — regarding a woman nursing her infant among prisoners',
      grade: 'sahih',
      gradeNote: 'Muttafaq alayh. The context: a woman among prisoners was desperately searching for her infant. When she found him she nursed him. The Prophet ﷺ said this.',
      connection: `Al-Rahman al-Rahim — these names carry a mercy that surpasses 
        the deepest human love imaginable: the love of a mother for her infant.`,
    },
  ],

  asbabNuzul: [
    {
      occasion: 'Why are the Mercy Names Repeated from Bismillah?',
      narrative: `The scholars of tafsir discuss why الرَّحْمَٰنِ الرَّحِيمِ 
        appears both at the opening (Bismillah) and again here in Ayah 3. 
        Ibn Kathir explains that the Bismillah serves as the opening of the 
        surah AND the opening of the Quran, while their appearance here within 
        the body of Al-Fatihah is for tawkid (emphasis). Al-Qurtubi adds: 
        "The repetition ensures that the reader's heart is softened with hope 
        in Allah's mercy before being addressed with the awe of the Day of 
        Judgment in the next ayah."`,
      source: "Ibn Kathir, Tafsir Vol. 1, p. 35; Al-Qurtubi, Al-Jami', Vol. 1",
      isAuthenticated: true,
    },
  ],

  fawaid: [
    {
      title: "99 Portions of Mercy Await — Do Not Despair",
      body: `The hadith of Sahih Bukhari says Allah kept 99 portions of mercy 
        for the Day of Judgment. On your hardest day, when you feel the weight 
        of your sins, know that the 99 portions have not been released yet. 
        They are waiting. Al-Rahman al-Rahim — both names in this ayah are 
        a promise for what is to come. Ibn Kathir writes: 
        "Al-Rahman is for this world; Al-Rahim is for the Hereafter — 
        and the Hereafter's mercy is 99 times greater."`,
      scholar: 'Ibn Kathir; Hadith from Sahih Bukhari',
      source: 'Tafsir Ibn Kathir, Vol. 1; Sahih Bukhari',
      actionPoint: "Write down one sin or regret that makes you feel hopeless. Then read: الرَّحْمَٰنِ الرَّحِيمِ. Allah has 99 portions of mercy yet to deploy. Make tawbah today.",
    },
    {
      title: 'Mercy Before Judgment — Always',
      body: `Notice the order of Al-Fatihah: mercy (Ayahs 1–3) comes before 
        judgment (Ayah 4). This is not accidental — it is the divine order of 
        priority. Ibn al-Qayyim in Madarij al-Salikin says: "Allah's mercy 
        precedes His wrath — this is stated explicitly in a Hadith Qudsi: 
        'My mercy precedes My wrath' (Sahih Bukhari)." Al-Fatihah structures 
        your relationship with Allah in the correct sequence: love and hope 
        first, then awe.`,
      scholar: 'Ibn al-Qayyim; Sahih Bukhari',
      source: 'Madarij al-Salikin, Vol. 1; Sahih Bukhari (hadith on mercy preceding wrath)',
      actionPoint: "Before you make any du'a today, start with praise and remembrance of Allah's mercy. Don't jump straight to asking. Follow the order of Al-Fatihah.",
    },
  ],

  xpGrammar: 25,
  xpHadith: 25,
  xpNuzul: 15,
  xpFawaid: 20,
};

// ─────────────────────────────────────────────────────────────────────────────
// AYAH 4 — مَالِكِ يَوْمِ الدِّينِ
// ─────────────────────────────────────────────────────────────────────────────

const AYAH_4: AyahLesson = {
  surahNumber: 1,
  surahName: 'Al-Fatihah',
  surahNameArabic: 'الْفَاتِحَة',
  ayahNumber: 4,
  arabic: 'مَالِكِ يَوْمِ الدِّينِ',
  transliteration: 'māliki yawmi d-dīn',
  translation: 'Master of the Day of Recompense.',
  translationSource: 'Sahih International',

  words: [
    {
      arabic: 'مَالِكِ',
      transliteration: 'māliki',
      translation: 'Master / Owner',
      type: 'sifah',
      root: 'م-ل-ك',
      verbForm: 'Active Participle (اسم الفاعل) — Pattern: فَاعِل',
      irab: `Sifah (adjective) continuing the description of اللَّه from 
        Ayah 2, majrur, marked by kasra ِ. Also a mudaf (construct first 
        term) — its mudaf ilayh is يَوْمِ. Important: There are two variant 
        readings (qira'at) of this word, both authentic: مَالِكِ (Malik — 
        Owner/Master) in the recitation of Hafs from Asim, and مَلِكِ 
        (Malik — King) in other authenticated recitations (Nafi', Ibn Kathir 
        among others). Both are in the Quran. Source: Al-Qurtubi, Vol. 1; 
        Ibn Kathir, Vol. 1.`,
      balaghaNote: `The two readings complement rather than contradict each 
        other: Malik (Owner) implies total possession; Malik (King) implies 
        authority and sovereignty. Together they establish that on that Day, 
        Allah has both — ownership AND kingship. No other "king" or "owner" 
        will have any claim. Ibn Kathir, Vol. 1, p. 37.`,
    },
    {
      arabic: 'يَوْمِ',
      transliteration: 'yawmi',
      translation: 'of the Day',
      type: 'mudafilayh',
      root: 'ي-و-م',
      irab: `Mudaf ilayh of مَالِكِ, majrur, marked by kasra ِ. 
        Also a mudaf itself — its mudaf ilayh is الدِّين. 
        يَوْم (day) is indeterminate here — it is made specific by 
        its genitive complement الدِّين.`,
    },
    {
      arabic: 'الدِّينِ',
      transliteration: 'd-dīni',
      translation: 'the Recompense / Judgment',
      type: 'mudafilayh',
      root: 'د-ي-ن',
      irab: `Mudaf ilayh of يَوْمِ, majrur, marked by kasra ِ. 
        الدِّين here means recompense, judgment, and requital. 
        The root د-ي-ن carries the meaning of a debt being repaid — 
        every action will be accounted for and repaid in full. 
        Source: Lisan al-Arab, entry د-ي-ن; Ibn Kathir Vol. 1.`,
      balaghaNote: `Why not يَوْم الْقِيَامَة or يَوْم الْحَشْر? 
        Al-Sa'di explains: "الدِّين (recompense) is chosen because it 
        captures the essence of that Day — it is the day debts are settled, 
        accounts are closed, and every action receives its exact return. 
        No injustice. No escape." The word carries inevitability and 
        perfect justice. Taysir al-Karim al-Rahman.`,
    },
  ],

  hadiths: [
    {
      arabic: `وَالَّذِي نَفْسِي بِيَدِهِ، لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يَكُونَ اللَّهُ وَرَسُولُهُ أَحَبَّ إِلَيْهِ مِمَّا سِوَاهُمَا`,
      translation: `"By the One in whose Hand is my soul, none of you truly believes 
        until Allah and His Messenger are more beloved to him than everything else."`,
      source: 'Sahih al-Bukhari',
      bookNumber: 'Sahih al-Bukhari, Book 2, Hadith 15 (verify)',
      narratorChain: 'Narrated by Anas ibn Malik (رضي الله عنه)',
      grade: 'sahih',
      connection: `Māliki Yawmi l-Dīn — knowing that Allah is the Master of 
        Judgment Day should produce love AND awe simultaneously. The believer 
        loves Allah more than anything because they know the recompense awaits, 
        and they want to meet their Rabb in the best state.`,
    },
    {
      arabic: `الْكَيِّسُ مَنْ دَانَ نَفْسَهُ وَعَمِلَ لِمَا بَعْدَ الْمَوْتِ، وَالْعَاجِزُ مَنْ أَتْبَعَ نَفْسَهُ هَوَاهَا وَتَمَنَّى عَلَى اللَّهِ`,
      translation: `"The intelligent person is the one who holds himself accountable 
        and works for what comes after death. The incapable person is the one who 
        follows his desires and then places empty hopes in Allah."`,
      source: 'Sunan al-Tirmidhi; Ibn Majah',
      bookNumber: 'Sunan al-Tirmidhi, Book 37, Hadith 2459 (verify)',
      narratorChain: "Narrated by Shaddad ibn Aws (رضي الله عنه)",
      grade: 'hasan',
      gradeNote: "Al-Tirmidhi graded it Hasan. Al-Albani authenticated it.",
      connection: `Māliki Yawmi l-Dīn teaches us that the Day of Judgment is 
        real and preparation begins now. The Prophet ﷺ called the one who 
        prepares for it the "intelligent" (al-Kayyis). Reciting this ayah 
        should trigger preparation, not paralysis.`,
    },
  ],

  asbabNuzul: [
    {
      occasion: 'Why is the Day of Judgment Mentioned in Al-Fatihah?',
      narrative: `Al-Fatihah is the opening of the Quran and the framework 
        of every prayer. The scholars note that it moves from praise (Ayahs 1–3) 
        to the Day of Judgment (Ayah 4) before the servant makes their 
        supplication (Ayahs 5–7). This structure is deeply intentional: 
        one cannot properly ask Allah for guidance without awareness of where 
        the path leads — the Day of Recompense. Al-Qurtubi writes: 
        "Mentioning Yawm al-Din after His mercy is a balance — it prevents 
        the servant from relying on mercy alone without acting, and prevents 
        the servant from despairing of mercy by focusing only on judgment."`,
      source: "Al-Qurtubi, Al-Jami', Vol. 1; Ibn al-Qayyim, Madarij al-Salikin",
      isAuthenticated: true,
    },
  ],

  fawaid: [
    {
      title: 'Hold Yourself Accountable Before That Day Holds You',
      body: `Umar ibn al-Khattab (رضي الله عنه) said: 
        "Hold yourselves accountable before you are held accountable. 
        Weigh yourselves before you are weighed." 
        (Al-Tirmidhi in Zuhd, attributed to Umar.) 
        Māliki Yawmi l-Dīn is a daily reminder in every prayer: 
        a Day is coming when Allah alone owns the proceedings. 
        The Prophet ﷺ called the one who prepares for it the 
        "intelligent person" — al-kayyis.`,
      scholar: "Umar ibn al-Khattab (رضي الله عنه); Prophet's hadith via Shaddad ibn Aws",
      source: "Attributed to Umar in Al-Tirmidhi, Kitab al-Zuhd; Sunan al-Tirmidhi Hadith 2459",
      actionPoint: "Before sleeping tonight, spend 2 minutes in muhasaba (self-accounting): What did I do today that I would be pleased to present to Allah on Yawm al-Din?",
    },
    {
      title: 'Perfect Justice — Nothing Escapes',
      body: `الدِّين means the day debts are repaid in full. Al-Sa'di explains: 
        "Every injustice suffered, every good deed done in secret, every 
        moment of patience no one witnessed — it is all recorded. 
        Māliki Yawmi l-Dīn means He owns the Day when every account closes." 
        For the oppressed, this is the greatest comfort. For the oppressor, 
        the greatest warning. For the believer striving quietly — 
        it is the ultimate motivation.`,
      scholar: "Imam al-Sa'di",
      source: 'Taysir al-Karim al-Rahman, Al-Fatihah',
      actionPoint: "If you have been wronged and see no justice in this world, recite مَالِكِ يَوْمِ الدِّينِ and know: the account has not closed yet. It will be settled by the most just Judge who has ever existed.",
    },
  ],

  xpGrammar: 35,
  xpHadith: 25,
  xpNuzul: 20,
  xpFawaid: 30,
};

// ─────────────────────────────────────────────────────────────────────────────
// AYAH 5 — إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ
// ─────────────────────────────────────────────────────────────────────────────

const AYAH_5: AyahLesson = {
  surahNumber: 1,
  surahName: 'Al-Fatihah',
  surahNameArabic: 'الْفَاتِحَة',
  ayahNumber: 5,
  arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
  transliteration: "iyyāka na'budu wa-iyyāka nasta'īn",
  translation: 'You alone we worship and You alone we ask for help.',
  translationSource: 'Sahih International',

  words: [
    {
      arabic: 'إِيَّاكَ',
      transliteration: 'iyyāka',
      translation: 'You alone',
      type: 'fil',
      irab: `Damir munfasil (detached/separate pronoun) in the accusative 
        (nasb) position — it is the maf'ul bihi (direct object) of the verb 
        نَعْبُدُ. Crucially, it is placed BEFORE its verb. In Arabic, the 
        normal order is verb then object. Placing the object first creates 
        HASR (restriction/exclusivity): "YOU — and no other — we worship." 
        This is one of the most studied constructions in Arabic grammar. 
        Source: Alfiyya Ibn Malik, section on Damir; Sibawayhi, Al-Kitab.`,
      balaghaNote: `TAQDIM (fronting) for HASR (exclusivity) — placing إِيَّاكَ 
        before نَعْبُدُ restricts worship exclusively to Allah. 
        If the order were نَعْبُدُكَ (the normal form), it would mean 
        "we worship You" — grammatically correct but rhetorically weaker. 
        إِيَّاكَ نَعْبُدُ means "YOU — specifically, exclusively, only — 
        do we worship." This is the Quranic declaration of Tawhid 
        in its most precise grammatical form. Ibn Ashur, Al-Tahrir wal-Tanwir.`,
    },
    {
      arabic: 'نَعْبُدُ',
      transliteration: "na'budu",
      translation: 'we worship',
      type: 'fil',
      root: 'ع-ب-د',
      verbForm: 'Form I — present tense, 1st person plural (نَفْعُل pattern)',
      irab: `Fi'l mudari' (present/imperfect verb), marfu' (nominative), 
        marked by damma ُ. The fa'il (subject/doer) is the implied "we" 
        (نَحْنُ) within the verb. Root: ع-ب-د (to worship, to be a servant of). 
        The noun عَبْد (servant/slave) comes from this root.`,
    },
    {
      arabic: 'وَإِيَّاكَ',
      transliteration: 'wa-iyyāka',
      translation: 'and You alone',
      type: 'fil',
      irab: `وَ: harf atf (conjunction). إِيَّاكَ: same analysis as above — 
        maf'ul bihi placed before its verb (نَسْتَعِينُ) for hasr 
        (exclusivity). The repetition of إِيَّاكَ (fronted) before BOTH 
        verbs — worship AND seeking help — establishes that both are 
        exclusively for Allah.`,
    },
    {
      arabic: 'نَسْتَعِينُ',
      transliteration: "nasta'īnu",
      translation: 'we seek help',
      type: 'fil',
      root: 'ع-و-ن',
      verbForm: "Form X — اسْتَفْعَلَ pattern — 'to seek help'",
      irab: `Fi'l mudari', marfu', marked by damma ُ. Form X of the root 
        ع-و-ن. Form X always carries the meaning of SEEKING the action: 
        عَانَ (helped) → اسْتَعَانَ (sought help). The Form X pattern: 
        اسْتَفْعَلَ. Present: نَسْتَعِينُ.`,
      balaghaNote: `The order matters: worship (عِبَادَة) comes BEFORE 
        seeking help (اسْتِعَانَة). We establish our servitude first, 
        then we ask. This is the proper etiquette of du'a — established 
        by Ibn al-Qayyim as the reason Al-Fatihah begins with praise 
        before supplication. We prove our servitude before presenting 
        our need. Madarij al-Salikin, Vol. 1.`,
    },
  ],

  hadiths: [
    {
      arabic: `قَسَمْتُ الصَّلَاةَ بَيْنِي وَبَيْنَ عَبْدِي نِصْفَيْنِ... فَإِذَا قَالَ: إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ. قَالَ: هَذَا بَيْنِي وَبَيْنَ عَبْدِي، وَلِعَبْدِي مَا سَأَلَ`,
      translation: `"...When the servant says: 'You alone we worship and You alone we seek help from,' He says: 'This is between Me and My servant, and My servant shall have what he asked for.'"`,
      source: 'Sahih Muslim',
      bookNumber: 'Sahih Muslim, Book 4, Hadith 395 (verify on sunnah.com)',
      narratorChain: 'Narrated by Abu Hurayrah (رضي الله عنه)',
      grade: 'sahih',
      gradeNote: 'No dispute — Sahih Muslim. This is the pivotal ayah of the hadith qudsi, described as "between Me and My servant" — shared.',
      connection: `Allah describes this ayah as "between Me and My servant" — 
        a covenant. The first half of Al-Fatihah (Ayahs 1–4) is pure praise. 
        This ayah is the turning point — it is the moment the servant turns 
        directly to Allah and declares their servitude and dependency.`,
    },
    {
      arabic: `احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجَزْ`,
      translation: `"Be eager for what benefits you, seek help from Allah, and do not give up."`,
      source: 'Sahih Muslim',
      bookNumber: 'Sahih Muslim, Book 33, Hadith 2664 (verify)',
      narratorChain: 'Narrated by Abu Hurayrah (رضي الله عنه)',
      grade: 'sahih',
      gradeNote: 'Sahih Muslim. No dispute.',
      connection: `وَإِيَّاكَ نَسْتَعِينُ — "we seek help from You alone." 
        The Prophet ﷺ commanded the same: seek help from Allah. 
        This is not passivity — it is combined with "be eager" and 
        "do not give up." Islamic isti'ana (seeking help) is paired 
        with personal effort.`,
    },
  ],

  asbabNuzul: [
    {
      occasion: 'The Shift from 3rd Person to 2nd Person — Iltifat',
      narrative: `Ayahs 1–4 of Al-Fatihah speak ABOUT Allah in the third person: 
        "Praise belongs to ALLAH (3rd)... LORD of the worlds (3rd)... 
        MASTER of the Day of Judgment (3rd)." Then Ayah 5 suddenly 
        shifts: "YOU alone we worship (2nd)." The scholars of balagha 
        call this ILTIFAT (التِفَات) — a sudden shift of address. 
        Al-Zamakhshari, Ibn Ashur, and Ibn Kathir all discuss this. 
        The reason: as the servant praises Allah in Ayahs 1–4, they 
        become so present in the praise that they naturally turn 
        directly to Him. The shift from 3rd to 2nd person is the 
        moment the servant arrives in Allah's presence. 
        Ibn al-Qayyim calls this one of the most beautiful moments 
        in all of Quranic rhetoric.`,
      source: "Ibn al-Qayyim, Madarij al-Salikin; Ibn Ashur, Al-Tahrir wal-Tanwir, Vol. 1; Ibn Kathir, Tafsir Vol. 1",
      isAuthenticated: true,
    },
  ],

  fawaid: [
    {
      title: 'The Declaration of Tawhid in Every Prayer',
      body: `إِيَّاكَ نَعْبُدُ is the Quranic declaration of Tawhid al-Uluhiyya 
        (the oneness of Allah in worship). Ibn al-Qayyim dedicates extensive 
        pages to this ayah in Madarij al-Salikin, saying: "The entire religion 
        revolves around these two phrases: I worship You alone (iyyāka na'budu) 
        and I rely on You alone (iyyāka nasta'in). The first is freedom from 
        shirk; the second is freedom from delusion about one's own power." 
        Every prayer is a renewal of this covenant — at minimum 17 times a day.`,
      scholar: 'Ibn al-Qayyim al-Jawziyya',
      source: 'Madarij al-Salikin, Vol. 1, Chapter on Al-Fatihah',
      actionPoint: "In your next salah, pause consciously at إِيَّاكَ نَعْبُدُ and feel the weight of what you're saying: 'You — specifically You — I worship. No one and nothing else holds this position.'",
    },
    {
      title: 'Worship First, Then Ask — The Etiquette of Du\'a',
      body: `Notice: worship (عِبَادَة) comes before seeking help (اسْتِعَانَة). 
        This is the proper order of approaching Allah. Ibn Kathir writes: 
        "He begins with worship before asking — for the one who worships 
        Allah is more deserving of having his request answered than one who 
        comes with only a request." This is why every du'a should begin with 
        praise, then salawat on the Prophet ﷺ, then ask. Al-Fatihah 
        teaches the etiquette before teaching the request.`,
      scholar: 'Ibn Kathir; Ibn al-Qayyim',
      source: "Tafsir Ibn Kathir, Vol. 1; Madarij al-Salikin",
      actionPoint: "The next time you make du'a outside salah: begin with الحمد لله and salawat on the Prophet ﷺ before your request. Follow the Fatihah model.",
    },
    {
      title: 'You Are Not Alone — Never Were',
      body: `وَإِيَّاكَ نَسْتَعِينُ — we seek help from You alone. 
        The word اسْتِعَانَة (seeking help) in Arabic implies a desperate, 
        wholehearted turn to another for assistance. Al-Sa'di writes: 
        "Isti'ana is sought from Allah for every matter — big and small. 
        Even tying your sandal should be done with awareness that Allah 
        is the One who helped you tie it." No moment is too small for 
        Allah's help. No need is too great. The same word is used for 
        tying sandals and for escaping trials.`,
      scholar: "Imam al-Sa'di",
      source: 'Taysir al-Karim al-Rahman, Al-Fatihah',
      actionPoint: "When you face any difficulty today — small or large — say: وَإِيَّاكَ نَسْتَعِينُ before attempting to solve it alone. Then act.",
    },
  ],

  xpGrammar: 45,
  xpHadith: 30,
  xpNuzul: 25,
  xpFawaid: 30,
};

// ─────────────────────────────────────────────────────────────────────────────
// AYAH 6 — اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ
// ─────────────────────────────────────────────────────────────────────────────

const AYAH_6: AyahLesson = {
  surahNumber: 1,
  surahName: 'Al-Fatihah',
  surahNameArabic: 'الْفَاتِحَة',
  ayahNumber: 6,
  arabic: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
  transliteration: 'ihdinā ṣ-ṣirāṭa l-mustaqīm',
  translation: 'Guide us to the straight path.',
  translationSource: 'Sahih International',

  words: [
    {
      arabic: 'اهْدِنَا',
      transliteration: 'ihdinā',
      translation: 'Guide us',
      type: 'amr',
      root: 'ه-د-ي',
      verbForm: 'Form I — Command (fi\'l amr)',
      irab: `Fi'l amr (command verb), constructed from the root ه-د-ي. 
        The command form of Form I yaf'ilu verbs: اِفْعِل. The suffix 
        نَا is a muttasil (attached) pronoun functioning as maf'ul bihi 
        (direct object) — "us." The verb هَدَى takes two objects in Arabic: 
        (1) the person guided (نَا = us) and (2) the path guided to 
        (الصِّرَاطَ). Both are present here. Source: Al-Ajurrumiyya, 
        Ch. on Fi'l al-Amr.`,
      balaghaNote: `Note the "us" — not "me." Even when praying alone, 
        the Muslim prays for the entire community of believers. 
        This collective supplication is itself an act of care and solidarity. 
        Al-Qurtubi, Vol. 1.`,
    },
    {
      arabic: 'الصِّرَاطَ',
      transliteration: 'ṣ-ṣirāṭa',
      translation: 'the path / the way',
      type: 'mafulbih',
      root: 'ص-ر-ط',
      irab: `Maf'ul bihi (direct object) of اهْدِنَا, mansub (accusative), 
        marked by fatha َ. The definite article الـ here is for 'ahd 
        (specific reference) — THE path, the one and only. Not "a path" 
        but THE path. This specificity is intentional.`,
      balaghaNote: `الصِّرَاط not صِرَاط — the definite article establishes 
        uniqueness. There is one straight path to Allah, not multiple equally 
        valid options. This is one of the Quran's clearest statements on the 
        singularity of Truth. Al-Sa'di; Ibn Kathir, Vol. 1.`,
    },
    {
      arabic: 'الْمُسْتَقِيمَ',
      transliteration: 'l-mustaqīm',
      translation: 'the straight / the upright',
      type: 'sifah',
      root: 'ق-و-م',
      verbForm: 'Active Participle of Form X (اسْتَقَامَ)',
      irab: `Sifah (adjective) of الصِّرَاط, following it in case — 
        mansub, marked by fatha َ. Derived from Form X of root ق-و-م: 
        اسْتَقَامَ (to be straight, to stand firm, to be upright). 
        The active participle pattern of Form X: مُسْتَفْعِل.`,
      balaghaNote: `الْمُسْتَقِيم from اسْتَقَامَ (Form X) implies a path 
        that has achieved straightness — it is not merely "direct" but 
        firmly, perfectly, and completely straight. Ibn al-Qayyim describes 
        the Sirat al-Mustaqim as "knowledge of the truth and acting upon it." 
        Madarij al-Salikin, the entire book is an exegesis of Ayah 6.`,
    },
  ],

  hadiths: [
    {
      arabic: `إِنَّ اللَّهَ ضَرَبَ مَثَلًا صِرَاطًا مُسْتَقِيمًا، وَعَلَى جَنْبَتَيِ الصِّرَاطِ سُورَانِ، فِيهِمَا أَبْوَابٌ مُفَتَّحَةٌ...`,
      translation: `"Allah has set forth a parable: a straight path, and on both sides of the path are walls with open doors... 
        And at the head of the path there is a caller saying: 'O people, enter the path altogether and do not turn away from it.'"`,
      source: 'Musnad Ahmad; authenticated by al-Albani',
      bookNumber: 'Musnad Ahmad — verify hadith number; referenced by Ibn Kathir in Al-Fatihah tafsir',
      narratorChain: "Narrated by al-Nu'man ibn Bashir (رضي الله عنه)",
      grade: 'hasan',
      gradeNote: 'Al-Albani authenticated it. Ibn Kathir cites it in his tafsir of Al-Fatihah. Verify the chain independently.',
      connection: `This hadith is a direct commentary on الصِّرَاطَ الْمُسْتَقِيمَ 
        — the Prophet ﷺ himself explained the metaphor of the straight path. 
        The open doors on the sides are the temptations to leave the path. 
        The caller at the beginning is the Quran.`,
    },
    {
      arabic: `تَرَكْتُ فِيكُمْ أَمْرَيْنِ لَنْ تَضِلُّوا مَا تَمَسَّكْتُمْ بِهِمَا: كِتَابَ اللَّهِ وَسُنَّةَ نَبِيِّهِ`,
      translation: `"I have left among you two things. As long as you hold to them, you will never go astray: the Book of Allah and the Sunnah of His Prophet."`,
      source: 'Al-Muwatta\' Imam Malik; referenced in multiple hadith collections',
      bookNumber: "Al-Muwatta', Book 46 (verify); also in Al-Hakim's Mustadrak",
      narratorChain: 'Narrated by Malik ibn Anas from Abu Hurayrah; other chains exist',
      grade: 'sahih',
      gradeNote: "The meaning is widely authenticated even if individual chain discussions exist. Al-Albani authenticated a version in Sahih al-Jami'.",
      connection: `اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ — we ask for the straight path. 
        The Prophet ﷺ told us what it is: the Quran and his Sunnah. 
        This du'a is answered by following both.`,
    },
  ],

  asbabNuzul: [
    {
      occasion: 'Why Ask for Guidance If You Are Already Muslim?',
      narrative: `Scholars are often asked: if a Muslim is already guided, 
        why ask for hidayah (guidance) 17 times a day? The answer is found 
        in the Arabic itself — there are multiple levels of hidayah. 
        The first level is being shown the path (the Islam a person already 
        has). The second and deeper level is being guided step by step, 
        moment by moment, along the path. Ibn al-Qayyim explains in 
        Madarij al-Salikin: "The servant needs the guidance of Al-Fatihah 
        every moment more than they need breath, for the misguidance of the 
        heart is a death more severe than the death of the body." 
        We ask for guidance in every prayer because we need it in every prayer.`,
      source: "Ibn al-Qayyim, Madarij al-Salikin, Vol. 1; Ibn Kathir, Tafsir Vol. 1, p. 50",
      isAuthenticated: true,
    },
  ],

  fawaid: [
    {
      title: 'You Need This Du\'a More Than You Know',
      body: `Ibn al-Qayyim's entire masterpiece Madarij al-Salikin is a 
        commentary on three words from Ibn al-Qayyim's teacher Ibn Taymiyya: 
        the stations of the journey to Allah. The journey begins with 
        اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ. He writes: "The heart without 
        constant guidance veers off the path the way a ship without a 
        rudder veers off course — imperceptibly at first, then dramatically." 
        This is why we say it 17 times: not once, not weekly, not monthly. 
        Seventeen times every single day.`,
      scholar: 'Ibn al-Qayyim al-Jawziyya',
      source: 'Madarij al-Salikin, Vol. 1, Introduction and Al-Fatihah commentary',
      actionPoint: "After Fajr today, make this du'a from the Sunnah: اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ — 'O Allah, guide me among those You have guided.' (From Dua al-Qunut, Sunan Abu Dawud — verify)",
    },
    {
      title: 'The Straight Path Has a Definition',
      body: `Many assume "the straight path" is vague. It is not. The Prophet ﷺ 
        explicitly described it (Musnad Ahmad, hadith above): it is a clear road 
        with walls on both sides (boundaries of halal and haram) and open doors 
        (temptations). A caller at the head of the path says: "Enter it and do 
        not leave it." Ibn Kathir says: "That caller is the Quran." 
        The Sirat al-Mustaqim is specific: it is the Quran and Sunnah in 
        practice.`,
      scholar: 'Ibn Kathir; narration from al-Nu\'man ibn Bashir',
      source: "Tafsir Ibn Kathir, Vol. 1, Al-Fatihah; Musnad Ahmad",
      actionPoint: "Identify one door on the side of your path that keeps pulling you off it. Name it honestly. Then make the du'a of this ayah specifically for protection from that one door.",
    },
  ],

  xpGrammar: 40,
  xpHadith: 30,
  xpNuzul: 25,
  xpFawaid: 30,
};

// ─────────────────────────────────────────────────────────────────────────────
// AYAH 7 — صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ ...
// ─────────────────────────────────────────────────────────────────────────────

const AYAH_7: AyahLesson = {
  surahNumber: 1,
  surahName: 'Al-Fatihah',
  surahNameArabic: 'الْفَاتِحَة',
  ayahNumber: 7,
  arabic: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
  transliteration: "ṣirāṭa lladhīna an'amta 'alayhim ghayri l-maghḍūbi 'alayhim wa-lā ḍ-ḍāllīn",
  translation: 'The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.',
  translationSource: 'Sahih International',

  words: [
    {
      arabic: 'صِرَاطَ',
      transliteration: 'ṣirāṭa',
      translation: 'the path of',
      type: 'mafulbih',
      root: 'ص-ر-ط',
      irab: `Badal (substitute/appositive) of الصِّرَاطَ from the previous 
        ayah, mansub, marked by fatha َ. Also mudaf — its mudaf ilayh 
        is الَّذِينَ. This ayah explains and specifies WHICH straight 
        path was meant in Ayah 6.`,
    },
    {
      arabic: 'الَّذِينَ',
      transliteration: 'lladhīna',
      translation: 'those who',
      type: 'ism',
      irab: `Isim mawsul (relative pronoun), plural masculine. 
        Mudaf ilayh of صِرَاطَ. The relative clause that follows 
        (أَنْعَمْتَ عَلَيْهِمْ) is the sila (the connected clause 
        that defines who الَّذِينَ are).`,
    },
    {
      arabic: 'أَنْعَمْتَ',
      transliteration: "an'amta",
      translation: 'You have bestowed favor',
      type: 'fil',
      root: 'ن-ع-م',
      verbForm: 'Form IV (أَفْعَلَ) — past tense, 2nd person singular',
      irab: `Fi'l madi (past verb), Form IV. The ta' at the end is the 
        fa'il (doer) — "You" (addressing Allah directly). Active voice: 
        Allah is the direct subject who bestows favor. Compare with the 
        next phrase where the passive voice is used.`,
      balaghaNote: `CRITICAL Balagha observation — Ibn Ashur and others note:
        أَنْعَمْتَ عَلَيْهِمْ (active — "YOU bestowed favor on them") 
        vs الْمَغْضُوبِ عَلَيْهِمْ (passive — "those upon whom wrath 
        was incurred" — the agent is unnamed). 
        Allah's mercy and favor are attributed directly and actively to Him. 
        The wrath is expressed in the passive — distancing it from direct 
        divine attribution as a matter of divine courtesy (adab). 
        This is called "Al-Uslub al-Hakim" — the courteous rhetorical style. 
        Al-Tahrir wal-Tanwir, Ibn Ashur; also noted by Ibn al-Qayyim.`,
    },
    {
      arabic: 'غَيْرِ',
      transliteration: 'ghayri',
      translation: 'not / other than',
      type: 'sifah',
      root: 'غ-ي-ر',
      irab: `Sifah (adjective) of الَّذِينَ, or badal (substitute), 
        majrur, marked by kasra ِ. Mudaf — its mudaf ilayh is 
        الْمَغْضُوبِ. The word غَيْر means "other than" or "not" — 
        it negates the following.`,
    },
    {
      arabic: 'الْمَغْضُوبِ',
      transliteration: 'l-maghḍūbi',
      translation: 'those upon whom wrath was incurred',
      type: 'mafulbih',
      root: 'غ-ض-ب',
      verbForm: 'Passive Participle (اسم المفعول) — Pattern: مَفْعُول',
      irab: `Ism maf'ul (passive participle) from غَضِبَ (to be angry). 
        Mudaf ilayh of غَيْرِ, majrur. Note: passive — the agent 
        of the anger is not stated in the Arabic (deliberate, as 
        noted in balagha above). عَلَيْهِمْ: jar wal-majrur attached.`,
    },
    {
      arabic: 'وَلَا الضَّالِّينَ',
      transliteration: 'wa-lā ḍ-ḍāllīn',
      translation: 'nor those who are astray',
      type: 'mafulbih',
      root: 'ض-ل-ل',
      verbForm: 'Active Participle (اسم الفاعل) — Pattern: فَاعِل, plural',
      irab: `وَ: harf atf (conjunction). لَا: for emphasis of the negation 
        (here it is not the negating "la" of the nominal sentence but a 
        reinforcing particle). الضَّالِّين: ism fa'il (active participle) 
        from ضَلَّ (to go astray), plural, mansub/majrur following the 
        grammatical position established by the conjunction.`,
      balaghaNote: `الْمَغْضُوبِ عَلَيْهِمْ vs الضَّالِّين — the scholars 
        note a difference: the first group had knowledge but did not act 
        on it (passive — wrath came to them). The second group acted but 
        without knowledge (active — they went astray). The Quran closes 
        Al-Fatihah by warning against both: having knowledge without 
        action, and having zeal without knowledge. Al-Qurtubi; Ibn Kathir.`,
    },
  ],

  hadiths: [
    {
      arabic: `الْمَغْضُوبُ عَلَيْهِمُ الْيَهُودُ، وَالضَّالُّونَ النَّصَارَى`,
      translation: `"Al-Maghdub 'alayhim are the Jews (in this context), and al-Dallin are the Christians (in this context)."`,
      source: "Sunan al-Tirmidhi; Musnad Ahmad; also referenced by Ibn Kathir",
      bookNumber: "Sunan al-Tirmidhi, Book 44, Hadith 2953 (verify); Musnad Ahmad via 'Adi ibn Hatim",
      narratorChain: "Narrated by 'Adi ibn Hatim al-Ta'i (رضي الله عنه)",
      grade: 'hasan',
      gradeNote: `Al-Tirmidhi graded it Hasan Sahih. Al-Albani authenticated it. 
        IMPORTANT CONTEXTUAL NOTE for teachers: The scholars explain that this 
        refers to the qualities, not a blanket condemnation of all individuals 
        from those communities for all time. Ibn Kathir clarifies: those who 
        had the knowledge of the Torah and abandoned it incurred wrath; those 
        who worshipped without sound knowledge went astray. Any Muslim who has 
        knowledge and abandons it falls into the first category. Any person who 
        worships with sincere zeal but follows innovations falls into the second. 
        This must be taught with wisdom and nuance.`,
      connection: `This hadith directly identifies the referents of the final 
        ayah of Al-Fatihah. Every recitation of this ayah is a renewed du'a: 
        "Do not let us fall into either category — knowledge without action, 
        or action without knowledge."`,
    },
    {
      arabic: `إِنَّ اللَّهَ يَرْفَعُ بِهَذَا الْكِتَابِ أَقْوَامًا وَيَضَعُ بِهِ آخَرِينَ`,
      translation: `"Indeed Allah raises some peoples with this Book and lowers others with it."`,
      source: 'Sahih Muslim',
      bookNumber: 'Sahih Muslim, Book 7, Hadith 817 (verify)',
      narratorChain: "Narrated by 'Umar ibn al-Khattab (رضي الله عنه)",
      grade: 'sahih',
      gradeNote: 'Sahih Muslim. No dispute.',
      connection: `The straight path is the path of the Quran. Those who follow 
        it are raised; those who abandon it — even while possessing it — are 
        lowered. The warning of الْمَغْضُوبِ عَلَيْهِمْ is relevant to every 
        Muslim who has the Quran but does not act on it.`,
    },
  ],

  asbabNuzul: [
    {
      occasion: 'Al-Fatihah Ends with a Warning — Not a Punishment',
      narrative: `Scholars note that Al-Fatihah ends not with a threat but with 
        a du'a for protection. We do not say "We reject those who went astray" 
        — we say "Do not put us among them." The ending is a supplication of 
        protection, not a condemnation of others. Ibn al-Qayyim writes in 
        Madarij al-Salikin: "The surah ends where it must — asking Allah to 
        save us from the two pitfalls of religion: knowing and not acting 
        (wrath), and acting without knowledge (misguidance). This is the 
        complete programme of the believer."`,
      source: "Ibn al-Qayyim, Madarij al-Salikin, Vol. 1; Ibn Kathir, Tafsir Vol. 1, p. 55",
      isAuthenticated: true,
    },
    {
      occasion: 'Why Does the Imam Say "Ameen" Aloud After Al-Fatihah?',
      narrative: `The Prophet ﷺ said: "When the imam says Ameen, say Ameen — 
        for whoever's Ameen coincides with the Ameen of the angels, his past 
        sins are forgiven." (Sahih Bukhari, Book 10, Hadith 780 — verify). 
        Ameen (آمِين) means "O Allah, answer this du'a." It is the seal of 
        the du'a of Al-Fatihah — particularly the du'a of Ayah 7. 
        After asking to be saved from misguidance, the congregation 
        collectively says: Ameen. Source: Sahih Bukhari.`,
      source: 'Sahih al-Bukhari, Book 10, Hadith 780 (verify edition)',
      isAuthenticated: true,
    },
  ],

  fawaid: [
    {
      title: 'Two Pitfalls — Both Are for Muslims to Fear',
      body: `The Prophet ﷺ identified the referents of this ayah. But the 
        scholars are clear: these are QUALITIES, not permanent identities tied 
        to communities. Every Muslim with knowledge who abandons it is in danger 
        of الْمَغْضُوب. Every Muslim who worships with zeal but based on 
        innovation or ignorance is in danger of الضَّالِّين. Al-Fatihah closes 
        by asking us to be saved from both. Ibn al-Qayyim says: "This is the 
        most comprehensive prayer: give me knowledge AND let me act on it. 
        Without either, I am in one of the two categories."`,
      scholar: 'Ibn al-Qayyim; Ibn Kathir',
      source: "Madarij al-Salikin, Vol. 1; Tafsir Ibn Kathir, Vol. 1",
      actionPoint: "Ask yourself honestly today: Do I have Islamic knowledge I am not acting on? (First warning.) Am I doing deeds without checking if they are correct? (Second warning.) Make du'a to be saved from both.",
    },
    {
      title: 'The Power of Ameen — Angels Say It With You',
      body: `The Hadith of Sahih Bukhari establishes that when the congregation 
        says Ameen after Al-Fatihah in salah, the angels say Ameen at the same 
        moment. If a person's Ameen coincides with the angels', their past sins 
        are forgiven. The Prophet ﷺ said: "Say Ameen" — indicating it is an 
        active instruction, not a passive conclusion. Al-Nawawi in his commentary 
        on Sahih Muslim explains this shows the high status of Al-Fatihah: 
        the entire heavenly assembly participates in its conclusion.`,
      scholar: 'Al-Nawawi; Sahih Bukhari',
      source: "Sahih al-Bukhari, Book 10, Hadith 780 (verify); Al-Nawawi, Sharh Sahih Muslim",
      actionPoint: "In your next salah — whether alone or in congregation — say Ameen with presence. Know that at that moment, the angels are saying it too. Make your Ameen a conscious, heartfelt seal on the greatest du'a ever composed.",
    },
    {
      title: "Al-Fatihah: A Complete Theology in 7 Verses",
      body: `Ibn al-Qayyim summarises Al-Fatihah in Madarij al-Salikin: 
        "It contains the knowledge of Allah (His names, attributes, His Lordship), 
        the acknowledgment of the servant (worship and reliance), and the goal 
        of creation (guidance to the straight path). Whoever understands 
        Al-Fatihah has understood the religion." This is why it is called 
        Umm al-Quran — the mother, the origin, the summary of everything 
        that follows in the 113 surahs. It is recited 17 times daily because 
        you need all of it, every day.`,
      scholar: 'Ibn al-Qayyim al-Jawziyya',
      source: 'Madarij al-Salikin, Vol. 1, Closing section on Al-Fatihah',
      actionPoint: "Read Al-Fatihah one more time — slowly, in Arabic, with its meaning. You have now studied every word of it. This is no longer just an opening. It is your covenant, your praise, your declaration, your request, and your protection. Say it in your next prayer like it is the first time.",
    },
  ],

  xpGrammar: 50,
  xpHadith: 30,
  xpNuzul: 25,
  xpFawaid: 35,
};

// ─────────────────────────────────────────────────────────────────────────────
// EXPORT — ALL 7 AYAHS
// ─────────────────────────────────────────────────────────────────────────────

export const AL_FATIHAH: AyahLesson[] = [
  AYAH_1,
  AYAH_2,
  AYAH_3,
  AYAH_4,
  AYAH_5,
  AYAH_6,
  AYAH_7,
];

export default AL_FATIHAH;

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * VERIFICATION CHECKLIST — Before Publishing This File
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * Go through every hadith in this file and verify against sunnah.com or
 * the physical book. Check:
 * [ ] Sahih Muslim 395 (Hadith Qudsi on Al-Fatihah) — confirm number
 * [ ] Sahih Bukhari 756 (No prayer without Al-Fatihah) — confirm
 * [ ] Sahih Bukhari 6000 (99 portions of mercy) — confirm
 * [ ] Sahih Bukhari 5999 (Allah more merciful than mother) — confirm
 * [ ] Sunan Tirmidhi 2459 (al-Kayyis man) — confirm grade
 * [ ] Sunan Tirmidhi 2953 ('Adi ibn Hatim hadith) — confirm + teach with context
 * [ ] Sahih Muslim 817 (Allah raises with the Quran) — confirm
 * [ ] Sahih Bukhari 780 (Ameen with the angels) — confirm
 * [ ] Musnad Ahmad hadiths — verify individually
 *
 * Grammar notes:
 * [ ] Reviewed by someone with ijaza in Arabic grammar
 * [ ] All Arabic text has full tashkeel (diacritics)
 * [ ] Qira'at note on Ayah 4 (Malik vs Malik) is accurate
 *
 * Content notes:
 * [ ] Ayah 7 hadith taught with full scholarly context
 * [ ] No da'if hadiths presented without warning labels
 * [ ] All source attributions are accurate
 * ─────────────────────────────────────────────────────────────────────────────
 */