export interface HeritageAudioTrack {
  id: number;
  title: string;
  tradition: string;
  category?:
    | "Kerala & Indian Classical"
    | "World Classical Masterworks"
    | "Folk & World Instrumental"
    | "Nature & Ambient";
  audioUrl: string;
  pageUrl: string;
  license: string;
  attribution: string;
}

/**
 * Six flagship Kerala & South Indian open-licensed tracks from Wikimedia Commons
 * (kept intact for regression tests and Acknowledgements reference).
 */
export const KERALA_HERITAGE_TRACKS: HeritageAudioTrack[] = [
  {
    id: 1,
    title: "Pandi Melam (Thrissur Pooram)",
    tradition: "Kerala Traditional Percussion · Chenda, Ilathalam, Kuzhal & Kombu",
    category: "Kerala & Indian Classical",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Pandi_Melam.ogg",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Pandi_Melam.ogg",
    license: "CC BY-SA 3.0",
    attribution: "Manojk (recorded at Thrissur Pooram led by Peruvanam Kuttan Marar)",
  },
  {
    id: 2,
    title: "Chenda Melam (Sinkarimelam)",
    tradition: "Kerala Temple & Festival Percussion",
    category: "Kerala & Indian Classical",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Chenda_Melam.ogg",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Chenda_Melam.ogg",
    license: "CC BY-SA 3.0",
    attribution: "Alexabraham22da",
  },
  {
    id: 3,
    title: "Shri Nilotpala Nayike (Veena)",
    tradition: "South Indian Classical Veena",
    category: "Kerala & Indian Classical",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/3/39/Shri_Nilotpala_Nayike%2C_rendered_on_the_Veena_by_L_Ramakishnan.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Shri_Nilotpala_Nayike,_rendered_on_the_Veena_by_L_Ramakishnan.ogg",
    license: "CC0 1.0 Public Domain",
    attribution: "L Ramakrishnan",
  },
  {
    id: 4,
    title: "Bansuri Bamboo Flute (Bhairav)",
    tradition: "Indian Classical Bamboo Flute",
    category: "Kerala & Indian Classical",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Bansuri_sample_E_bass.ogg",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Bansuri_sample_E_bass.ogg",
    license: "Public Domain (PD-self)",
    attribution: "Prithoo",
  },
  {
    id: 5,
    title: "Ninnukori — Mohanam Varnam",
    tradition: "Carnatic Vocal & Tanpura Drone",
    category: "Kerala & Indian Classical",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/5/5d/Ninnukori-Mohanam-ramakrishnamurthy.wav",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Ninnukori-Mohanam-ramakrishnamurthy.wav",
    license: "CC BY 3.0",
    attribution: "Ramakrishnamurthy (CompMusic / Freesound dataset)",
  },
  {
    id: 6,
    title: "Evvare Ramayya — Carnatic Ensemble",
    tradition: "Carnatic Vocal, Violin & Mridangam",
    category: "Kerala & Indian Classical",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/8/82/Evvare_Ramayya_Nee_Sari-Gangeyabhushani-Adi-Tyagaraja~Ramakrishnan_Murthy-R_K_Shriramkumar-K_Arun_Prakash.wav",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Evvare_Ramayya_Nee_Sari-Gangeyabhushani-Adi-Tyagaraja~Ramakrishnan_Murthy-R_K_Shriramkumar-K_Arun_Prakash.wav",
    license: "CC BY-SA 4.0",
    attribution: "Ramakrishnan Murthy, R K Shriramkumar & K Arun Prakash",
  },
];

/**
 * 50 verified copyright-free, CC0, Public Domain, and Creative Commons music
 * and field recordings sourced directly from Wikimedia Commons.
 */
export const WEB_HERITAGE_MUSIC_50: HeritageAudioTrack[] = [
  ...KERALA_HERITAGE_TRACKS,
  {
    id: 7,
    title: "Kollam Concert (T M Krishna & Anirudhathreya)",
    tradition: "Kerala Carnatic Vocal & Kanjira Concert",
    category: "Kerala & Indian Classical",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/9/95/Anirudhathreya_accompanying_TM_Krishna_in_Ganjira_Guru_concert_Kollam_2023.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Anirudhathreya_accompanying_TM_Krishna_in_Ganjira_Guru_concert_Kollam_2023.ogg",
    license: "CC BY-SA 4.0",
    attribution: "Fotokannan",
  },
  {
    id: 8,
    title: "Ocean of Milk (Sitar)",
    tradition: "Indian Classical Sitar",
    category: "Kerala & Indian Classical",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/1/1e/Ocean_of_Milk%2C_Ranjit_Makkuni_--_Mahamaya_Experience.wav",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Ocean_of_Milk,_Ranjit_Makkuni_--_Mahamaya_Experience.wav",
    license: "CC BY-SA 4.0",
    attribution: "Ranjit Makkuni",
  },
  {
    id: 9,
    title: "Come Back My Love (Sitar)",
    tradition: "Indian Classical Sitar",
    category: "Kerala & Indian Classical",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/7/78/Come_back_my_Love%2C_Ranjit_Makkuni.wav",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Come_back_my_Love,_Ranjit_Makkuni.wav",
    license: "CC BY-SA 4.0",
    attribution: "Ranjit Makkuni",
  },
  {
    id: 10,
    title: "Raga Desh (Carnatic Violin)",
    tradition: "South Indian Classical Violin",
    category: "Kerala & Indian Classical",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/2/22/Desh_-_Tejas_Mallela.wav",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Desh_-_Tejas_Mallela.wav",
    license: "CC BY-SA 4.0",
    attribution: "Tejas Mallela",
  },
  {
    id: 11,
    title: "Solo Tabla Rhythm",
    tradition: "Indian Classical Percussion",
    category: "Kerala & Indian Classical",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/6/65/De-Tabla.ogg",
    pageUrl: "https://commons.wikimedia.org/wiki/File:De-Tabla.ogg",
    license: "CC BY-SA 4.0",
    attribution: "Jeuwre",
  },
  {
    id: 12,
    title: "Raga Bhairavi Archival Recording (1931)",
    tradition: "Historic Indian Classical",
    category: "Kerala & Indian Classical",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/d/df/Art_song_from_Meerut_Raga_Bhairavi_%281931%29.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Art_song_from_Meerut_Raga_Bhairavi_(1931).ogg",
    license: "Public domain",
    attribution: "Wikimedia Commons Historic Collection",
  },
  {
    id: 13,
    title: "Raga Bilaval Archival Recording (1931)",
    tradition: "Historic Indian Classical",
    category: "Kerala & Indian Classical",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/8/84/Art-song_from_Jummoo_Raga_Bilaval_%281931%29.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Art-song_from_Jummoo_Raga_Bilaval_(1931).ogg",
    license: "Public domain",
    attribution: "Wikimedia Commons Historic Collection",
  },
  {
    id: 14,
    title: "Aarti Shri Radha Govind (Devotional)",
    tradition: "Traditional Indian Temple Bhajan",
    category: "Kerala & Indian Classical",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/3/3c/Aarti_Shri_Radha_Govind%2C_Musical_Puja_Prayer.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Aarti_Shri_Radha_Govind,_Musical_Puja_Prayer.ogg",
    license: "CC0",
    attribution: "Jaipur Devotional Archive",
  },
  {
    id: 15,
    title: "Vivaldi — Winter Movement 2 (Largo)",
    tradition: "Baroque Violin & Strings",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/b/b1/11_-_Vivaldi_Winter_mvt_2_Largo_-_John_Harrison_violin.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:11_-_Vivaldi_Winter_mvt_2_Largo_-_John_Harrison_violin.ogg",
    license: "CC BY-SA 4.0",
    attribution: "John Harrison",
  },
  {
    id: 16,
    title: "Vivaldi — Winter Movement 3 (Allegro)",
    tradition: "Baroque Violin & Strings",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/2/21/12_-_Vivaldi_Winter_mvt_3_Allegro_-_John_Harrison_violin.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:12_-_Vivaldi_Winter_mvt_3_Allegro_-_John_Harrison_violin.ogg",
    license: "CC BY-SA 4.0",
    attribution: "John Harrison",
  },
  {
    id: 17,
    title: "Mozart — Symphony No. 29 in A Major",
    tradition: "Classical Orchestra",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/a/a9/Symphonie_no_29_en_la_majeur%2C_KV_201-186-WA_Mozart.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Symphonie_no_29_en_la_majeur,_KV_201-186-WA_Mozart.ogg",
    license: "CC0",
    attribution: "Wolfgang Amadeus Mozart",
  },
  {
    id: 18,
    title: "Beethoven — Septet in E-flat Major",
    tradition: "Classical Chamber Ensemble",
    category: "World Classical Masterworks",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/b/ba/BeethovenSeptet.OGG",
    pageUrl: "https://commons.wikimedia.org/wiki/File:BeethovenSeptet.OGG",
    license: "CC BY 3.0",
    attribution: "Ludwig van Beethoven",
  },
  {
    id: 19,
    title: "Brahms — Double Concerto (2nd Mvt)",
    tradition: "Romantic Cello & Orchestra",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/b/b7/CELLO_LIVE_PERFORMANCES_JOHN_MICHEL-Brahms_Double_Concerto_in_a_Op_102_2nd.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:CELLO_LIVE_PERFORMANCES_JOHN_MICHEL-Brahms_Double_Concerto_in_a_Op_102_2nd.ogg",
    license: "CC BY-SA 3.0",
    attribution: "John Michel",
  },
  {
    id: 20,
    title: "Brahms — Double Concerto (3rd Mvt)",
    tradition: "Romantic Cello & Orchestra",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/3/3c/CELLO_LIVE_PERFORMANCES_JOHN_MICHEL-Brahms_Double_Concerto_in_a_Op_102_3rd.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:CELLO_LIVE_PERFORMANCES_JOHN_MICHEL-Brahms_Double_Concerto_in_a_Op_102_3rd.ogg",
    license: "CC BY-SA 3.0",
    attribution: "John Michel",
  },
  {
    id: 21,
    title: "Ravel — String Quartet (2nd Movement)",
    tradition: "French Impressionist Strings",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/2/24/Ravel_-_String_Quartet%2C_mvt_2_-_US_Army_Band.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Ravel_-_String_Quartet,_mvt_2_-_US_Army_Band.ogg",
    license: "Public domain",
    attribution: "US Army Band",
  },
  {
    id: 22,
    title: "Mendelssohn — Midsummer Night's Dream Overture",
    tradition: "Symphonic Overture",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/b/b0/A_Midsummer_Night%27s_Dream_Op._61_Overture_%28Mendelssohn%29_European_Archive.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:A_Midsummer_Night%27s_Dream_Op._61_Overture_(Mendelssohn)_European_Archive.ogg",
    license: "Public domain",
    attribution: "European Archive",
  },
  {
    id: 23,
    title: "Mendelssohn — Dance of the Clowns",
    tradition: "Orchestral Scherzo",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/4/4f/A_Midsummer_Night%27s_Dream_Op._61_Dance_of_Clowns_%28Mendelssohn%29_European_Archive.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:A_Midsummer_Night%27s_Dream_Op._61_Dance_of_Clowns_(Mendelssohn)_European_Archive.ogg",
    license: "Public domain",
    attribution: "European Archive",
  },
  {
    id: 24,
    title: "Bach — Goldberg Variations Aria",
    tradition: "Baroque Harpsichord",
    category: "World Classical Masterworks",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d8/988-aria.lehman1.ogg",
    pageUrl: "https://commons.wikimedia.org/wiki/File:988-aria.lehman1.ogg",
    license: "Public domain",
    attribution: "Bradley Lehman",
  },
  {
    id: 25,
    title: "Bach — Goldberg Variation 8",
    tradition: "Baroque Keyboard",
    category: "World Classical Masterworks",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/a/ae/11_Goldberg_Variation_8.ogg",
    pageUrl: "https://commons.wikimedia.org/wiki/File:11_Goldberg_Variation_8.ogg",
    license: "CC BY-SA 3.0",
    attribution: "Bdegazio",
  },
  {
    id: 26,
    title: "Bach — Passacaglia & Fugue (Organ)",
    tradition: "Classical Pipe Organ",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/7/7c/20091104_Awadagin_Pratt_-_Bach%27s_Passacaglia_and_Fugue_in_C_minor%2C_BWV_582.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:20091104_Awadagin_Pratt_-_Bach%27s_Passacaglia_and_Fugue_in_C_minor,_BWV_582.ogg",
    license: "Public domain",
    attribution: "Awadagin Pratt",
  },
  {
    id: 27,
    title: "C. P. E. Bach — Flute Concerto (Allegro)",
    tradition: "Classical Flute & Chamber Orchestra",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/3/3e/Carl_Philipp_Emanuel_Bach-_Flute_Concerto_Gmaj_-_1._Allegro.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Carl_Philipp_Emanuel_Bach-_Flute_Concerto_Gmaj_-_1._Allegro.ogg",
    license: "CC BY-SA 2.0",
    attribution: "Advent Chamber Orchestra",
  },
  {
    id: 28,
    title: "C. P. E. Bach — Flute Concerto (Largo)",
    tradition: "Classical Flute & Chamber Orchestra",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/c/cb/Carl_Philipp_Emanuel_Bach-_Flute_Concerto_Gmaj_-_2._Largo.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Carl_Philipp_Emanuel_Bach-_Flute_Concerto_Gmaj_-_2._Largo.ogg",
    license: "CC BY-SA 2.0",
    attribution: "Advent Chamber Orchestra",
  },
  {
    id: 29,
    title: "C. P. E. Bach — Solfeggietto",
    tradition: "Solo Keyboard Study",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/d/d4/Carl_Philipp_Emanuel_Bach_-_Solfeggietto.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Carl_Philipp_Emanuel_Bach_-_Solfeggietto.ogg",
    license: "Public domain",
    attribution: "Nieb",
  },
  {
    id: 30,
    title: "Albinoni — Double Oboe Concerto (Adagio)",
    tradition: "Venetian Baroque Chamber",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/f/f4/Albinoni_-_Concerto_for_2_Oboes_in_F_Major%2C_op._9_No._3_-_2._Adagio.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Albinoni_-_Concerto_for_2_Oboes_in_F_Major,_op._9_No._3_-_2._Adagio.ogg",
    license: "CC BY-SA 2.0",
    attribution: "Advent Chamber Orchestra",
  },
  {
    id: 31,
    title: "Corelli — Violin Sonata Op. 5 No. 9",
    tradition: "Baroque Violin Sonata",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/2/2b/Corelli_Violin_Sonata_Op_5_No_9.wav",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Corelli_Violin_Sonata_Op_5_No_9.wav",
    license: "Public domain",
    attribution: "Arcangelo Corelli",
  },
  {
    id: 32,
    title: "Couperin — L'Art de toucher le Clavecin",
    tradition: "French Baroque Harpsichord",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/d/db/L%27Art_de_toucher_le_Clavecin_Fran%C3%A7ois_Couperin.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:L%27Art_de_toucher_le_Clavecin_Fran%C3%A7ois_Couperin.ogg",
    license: "CC0",
    attribution: "Francois Couperin",
  },
  {
    id: 33,
    title: "Stravinsky — L'Oiseau de feu (Firebird)",
    tradition: "20th-Century Orchestral Suite",
    category: "World Classical Masterworks",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d6/Oiseau_de_feu-stravinski.ogg",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Oiseau_de_feu-stravinski.ogg",
    license: "CC0",
    attribution: "Igor Stravinsky",
  },
  {
    id: 34,
    title: "Albeniz — Asturias (Leyenda)",
    tradition: "Spanish Classical Guitar / Piano",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/0/00/Isaac_Albeniz_-_Asturias_-_David_Hernando_Vitores.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Isaac_Albeniz_-_Asturias_-_David_Hernando_Vitores.ogg",
    license: "CC BY-SA 4.0",
    attribution: "David Hernando Vitores",
  },
  {
    id: 35,
    title: "Albeniz — Rumores de la Caleta",
    tradition: "Spanish Classical Instrumental",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/c/c2/Rumores_de_la_Caleta_Op_71_by_Isaac_Albeniz.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Rumores_de_la_Caleta_Op_71_by_Isaac_Albeniz.ogg",
    license: "Public domain",
    attribution: "David Surtees",
  },
  {
    id: 36,
    title: "Albeniz — Tango Op. 165 No. 2",
    tradition: "Spanish Chamber Duo",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/6/66/Isaac_Albeniz_-_Tango_Op.165_N%C2%BA2_-_David_Hernando_Vitores_-_Kayoko_Morimoto_%28Wasei_Duo%29.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Isaac_Albeniz_-_Tango_Op.165_N%C2%BA2_-_David_Hernando_Vitores_-_Kayoko_Morimoto_(Wasei_Duo).ogg",
    license: "CC BY-SA 4.0",
    attribution: "Wasei Duo",
  },
  {
    id: 37,
    title: "Dussek — Sonatina Op. 20 No. 1 in G",
    tradition: "Classical Piano Sonatina",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/7/7a/J._L._Dussek_-_Sonatina_Op._20_No._1_in_G_Major.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:J._L._Dussek_-_Sonatina_Op._20_No._1_in_G_Major.ogg",
    license: "CC BY-SA 4.0",
    attribution: "Actormusicus",
  },
  {
    id: 38,
    title: "Dussek — Sonatina Op. 20 No. 3 in F",
    tradition: "Classical Piano Sonatina",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/2/2a/J._L._Dussek_-_Sonatina_Op._20_No._3_in_F_Major.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:J._L._Dussek_-_Sonatina_Op._20_No._3_in_F_Major.ogg",
    license: "CC BY-SA 4.0",
    attribution: "Actormusicus",
  },
  {
    id: 39,
    title: "Alkan — Prelude Op. 31 in C Major",
    tradition: "Romantic Piano Prelude",
    category: "World Classical Masterworks",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/0/0e/Preludes%2C_Op._31_Lentement%2C_C_major_By_Charles-Valentin_Alkan.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Preludes,_Op._31_Lentement,_C_major_By_Charles-Valentin_Alkan.ogg",
    license: "CC BY-SA 3.0",
    attribution: "Karsten Hens",
  },
  {
    id: 40,
    title: "Monti — Czardas (Orchestral)",
    tradition: "Hungarian Concert Folk",
    category: "Folk & World Instrumental",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/2/27/USAFB_Czardas.ogg",
    pageUrl: "https://commons.wikimedia.org/wiki/File:USAFB_Czardas.ogg",
    license: "Public domain",
    attribution: "USAF Band",
  },
  {
    id: 41,
    title: "Arabic Qanun Plucked Zither",
    tradition: "Middle Eastern Heritage Instrument",
    category: "Folk & World Instrumental",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/4/49/ArabicQanunSample.ogg",
    pageUrl: "https://commons.wikimedia.org/wiki/File:ArabicQanunSample.ogg",
    license: "CC BY-SA 2.5",
    attribution: "Ariel Qassis",
  },
  {
    id: 42,
    title: "Ata Ratu — Lagu Perjalanan",
    tradition: "Indonesian Traditional Jungga Lute",
    category: "Folk & World Instrumental",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/1/11/Ata_Ratu_Lagu_Perjalanan.wav",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Ata_Ratu_Lagu_Perjalanan.wav",
    license: "CC BY-SA 4.0",
    attribution: "Kahi Ata Ratu",
  },
  {
    id: 43,
    title: "A Land of Corn & Wine (Archival Guitar)",
    tradition: "Instrumental Acoustic Folk",
    category: "Folk & World Instrumental",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/0/0e/A_Land_of_Corn_and_Wine_-_Daniel_William_Lawrence_-_Archival%2C_Instrumental_Blues_and_Folk_Music_Recording.wav",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:A_Land_of_Corn_and_Wine_-_Daniel_William_Lawrence_-_Archival,_Instrumental_Blues_and_Folk_Music_Recording.wav",
    license: "CC0",
    attribution: "Daniel William Lawrence",
  },
  {
    id: 44,
    title: "Arkansas Traveler (Traditional Fiddle)",
    tradition: "Traditional Acoustic Melody",
    category: "Folk & World Instrumental",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f0/Arkansas_Traveler.ogg",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Arkansas_Traveler.ogg",
    license: "CC BY-SA 3.0",
    attribution: "CambridgeBayWeather",
  },
  {
    id: 45,
    title: "Broken Hands Acoustic Improvisation",
    tradition: "Contemporary Guitar Improvisation",
    category: "Folk & World Instrumental",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/7/7c/Broken_Hands_Improvisation.ogg",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Broken_Hands_Improvisation.ogg",
    license: "CC BY 4.0",
    attribution: "Thomasbrunkard",
  },
  {
    id: 46,
    title: "Sacred Monochord Harmonic Drone",
    tradition: "Acoustic Meditation Drone",
    category: "Folk & World Instrumental",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Monochord.mp3",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Monochord.mp3",
    license: "CC0",
    attribution: "Hadi",
  },
  {
    id: 47,
    title: "Ragtime Piano (A Certain Party, 1910)",
    tradition: "Early 20th-Century Historic Piano",
    category: "Folk & World Instrumental",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/2/2c/%22A_Certain_Party_Rag%22%2C_by_Tom_Kelley_%281910%2C_Ragtime_piano%29.oga",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:%22A_Certain_Party_Rag%22,_by_Tom_Kelley_(1910,_Ragtime_piano).oga",
    license: "Public domain",
    attribution: "Tom Kelley",
  },
  {
    id: 48,
    title: "Night Monsoon Rain & Forest Wildlife",
    tradition: "Authentic Field Recording (Chang Khien)",
    category: "Nature & Ambient",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/a/a0/2013-07-24_00-19-04hrs_Chiang_Mai_Chang_Khien_rain_animal_sounds_night_time.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:2013-07-24_00-19-04hrs_Chiang_Mai_Chang_Khien_rain_animal_sounds_night_time.ogg",
    license: "CC BY-SA 3.0",
    attribution: "Takeaway",
  },
  {
    id: 49,
    title: "Oriental Pied Hornbill Forest Call",
    tradition: "Western Ghats & Asian Rainforest Wildlife",
    category: "Nature & Ambient",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/0/08/Anthracoceros-albirostris-oriental-pied-hornbill-calling.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Anthracoceros-albirostris-oriental-pied-hornbill-calling.ogg",
    license: "CC BY-SA 4.0",
    attribution: "Rushenb",
  },
  {
    id: 50,
    title: "Botanical Conservatory Ambience",
    tradition: "Glasshouse Acoustic Environment",
    category: "Nature & Ambient",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/5/5c/Atmo_%E2%80%93_Gew%C3%A4chshaus.mp3",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Atmo_%E2%80%93_Gew%C3%A4chshaus.mp3",
    license: "CC BY-SA 4.0",
    attribution: "Burkhard Mucke",
  },
];

export function getNextHeritageTrackIndex(
  currentIndex: number,
  total: number = KERALA_HERITAGE_TRACKS.length
): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}

/**
 * Tactile vinyl crack / needle-lift sound effect played cleanly via Web Audio
 * when the visitor presses the spinning music disk to crack & turn off.
 */
export function playVinylCrackSound() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;

    const ctx = new AudioCtor();
    const now = ctx.currentTime;

    const bufferSize = Math.floor(ctx.sampleRate * 0.16);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.pow(1 - i / bufferSize, 2.2);
      const spike = i % 190 < 9 ? 1.4 : 0.25;
      output[i] = (Math.random() * 2 - 1) * env * spike * 0.45;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1900, now);
    filter.Q.setValueAtTime(1.1, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.16);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    whiteNoise.start(now);
    whiteNoise.stop(now + 0.17);
  } catch {
    // Ignore audio context autoplay/browser restriction cleanly
  }
}

/**
 * Subtle warm stylus drop sound when starting playback.
 */
export function playVinylDropSound() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;

    const ctx = new AudioCtor();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(62, now + 0.09);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  } catch {
    // Ignore cleanly
  }
}
