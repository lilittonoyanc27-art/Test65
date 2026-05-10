import { TheoryPoint, QuizQuestion, NumberQuestion, TenseQuestion, ClockQuestion } from './types';

export const PRETERITO_THEORY: TheoryPoint[] = [
  {
    title: "⏳ Pretérito Perfecto",
    content: "Իսպաներենում Pretérito Perfecto-ն օգտագործվում է խոսելու համար այն գործողությունների մասին, որոնք տեղի են ունեցել անցյալում, բայց կապված են ներկայի հետ (օրինակ՝ այսօր, այս շաբաթ):",
  },
  {
    title: "🛠️ Կազմությունը",
    content: "Կազմվում է HABER օժանդակ բայի ներկա ժամանակով և հիմնական բայի հարակատար դերբայով (Participio):",
    conjugationTables: [
      {
        title: "Hablar (-AR)",
        rows: [
          { pronoun: "Yo", haber: "he", participio: "hablado" },
          { pronoun: "Tú", haber: "has", participio: "hablado" },
          { pronoun: "Él/Ella", haber: "ha", participio: "hablado" },
          { pronoun: "Nosotros", haber: "hemos", participio: "hablado" },
          { pronoun: "Vosotros", haber: "habéis", participio: "hablado" },
          { pronoun: "Ellos/Ellas", haber: "han", participio: "hablado" }
        ]
      },
      {
        title: "Comer (-ER)",
        rows: [
          { pronoun: "Yo", haber: "he", participio: "comido" },
          { pronoun: "Tú", haber: "has", participio: "comido" },
          { pronoun: "Él/Ella", haber: "ha", participio: "comido" },
          { pronoun: "Nosotros", haber: "hemos", participio: "comido" },
          { pronoun: "Vosotros", haber: "habéis", participio: "comido" },
          { pronoun: "Ellos/Ellas", haber: "han", participio: "comido" }
        ]
      },
      {
        title: "Vivir (-IR)",
        rows: [
          { pronoun: "Yo", haber: "he", participio: "vivido" },
          { pronoun: "Tú", haber: "has", participio: "vivido" },
          { pronoun: "Él/Ella", haber: "ha", participio: "vivido" },
          { pronoun: "Nosotros", haber: "hemos", participio: "vivido" },
          { pronoun: "Vosotros", haber: "habéis", participio: "vivido" },
          { pronoun: "Ellos/Ellas", haber: "han", participio: "vivido" }
        ]
      }
    ]
  },
  {
    title: "📚 Participio (Հարակատար դերբայ)",
    rules: [
      "• -AR վերջավորությամբ բայեր -> -ADO (hablado)",
      "• -ER / -IR վերջավորությամբ բայեր -> -IDO (comido, vivido)",
      "⚠️ Անկանոն բայեր: decir (dicho), hacer (hecho), ver (visto), escribir (escrito), romper (roto), volver (vuelto), abrir (abierto), poner (puesto)"
    ]
  },
  {
    title: "📍 Ժամանակային ցուցիչներ",
    markers: [
      "hoy (այսօր)",
      "esta mañana (այս առավոտ)",
      "esta semana (այս շաբաթ)",
      "este mes / este año (այս ամիս / այս տարի)",
      "últimamente (վերջերս)",
      "ya (արդեն) / todavía no (դեռ ոչ)"
    ]
  }
];

export const PREPOSITIONS_QUIZ: QuizQuestion[] = [
  { id: 1, sentence: "Voy ___ la escuela.", options: ["a", "en", "de"], correctAnswer: "a", translation: "Գնում եմ դպրոց:" },
  { id: 2, sentence: "Estamos ___ casa.", options: ["en", "a", "por"], correctAnswer: "en", translation: "Մենք տանն ենք:" },
  { id: 3, sentence: "El libro es ___ María.", options: ["de", "con", "a"], correctAnswer: "de", translation: "Գիրքը Մարիայինն է:" },
  { id: 4, sentence: "Camino ___ el parque.", options: ["por", "en", "con"], correctAnswer: "por", translation: "Քայլում եմ այգով:" },
  { id: 5, sentence: "Hablo ___ Juan.", options: ["con", "de", "en"], correctAnswer: "con", translation: "Խոսում եմ Խուանի հետ:" },
  { id: 6, sentence: "Este regalo es ___ ti.", options: ["para", "por", "de"], correctAnswer: "para", translation: "Այս նվերը քեզ համար է:" },
  { id: 7, sentence: "Vengo ___ Armenia.", options: ["de", "desde", "en"], correctAnswer: "de", translation: "Ես Հայաստանից եմ:" },
  { id: 8, sentence: "El gato está ___ la mesa.", options: ["sobre", "en", "bajo"], correctAnswer: "sobre", translation: "Կատուն սեղանի վրա է:" },
  { id: 9, sentence: "Trabajo ___ lunes a viernes.", options: ["de", "a", "desde"], correctAnswer: "de", translation: "Աշխատում եմ երկուշաբթիից ուրբաթ:" },
  { id: 10, sentence: "Pienso ___ mi familia.", options: ["en", "de", "con"], correctAnswer: "en", translation: "Մտածում եմ ընտանիքիս մասին:" },
  { id: 11, sentence: "Miro ___ la ventana.", options: ["por", "a", "con"], correctAnswer: "por", translation: "Նայում եմ պատուհանից:" },
  { id: 12, sentence: "Escucho ___ el profesor.", options: ["a", "en", "de"], correctAnswer: "a", translation: "Լսում եմ ուսուցչին:" },
  { id: 13, sentence: "Salgó ___ mis amigos.", options: ["con", "de", "a"], correctAnswer: "con", translation: "Դուրս եմ գալիս ընկերներիս հետ:" },
  { id: 14, sentence: "El avión vuela ___ las nubes.", options: ["sobre", "por", "bajo"], correctAnswer: "sobre", translation: "Ինքնաթիռը թռչում է ամպերի վրայով:" },
  { id: 15, sentence: "Esperamos ___ el autobús.", options: ["a", "por", "en"], correctAnswer: "a", translation: "Սպասում ենք ավտոբուսին:" },
  { id: 16, sentence: "Escribo ___ mi cuaderno.", options: ["en", "por", "de"], correctAnswer: "en", translation: "Գրում եմ տետրումս:" },
  { id: 17, sentence: "El tren viene ___ Madrid.", options: ["de", "a", "por"], correctAnswer: "de", translation: "Գնացքը գալիս է Մադրիդից:" },
  { id: 18, sentence: "Voy ___ el cine.", options: ["al", "en", "de"], correctAnswer: "al", translation: "Գնում եմ կինո:" },
  { id: 19, sentence: "Paso ___ el puente.", options: ["por", "en", "sobre"], correctAnswer: "por", translation: "Անցնում եմ կամրջով:" },
  { id: 20, sentence: "Estoy ___ Armenia ___ hace un año.", options: ["en/desde", "a/de", "por/con"], correctAnswer: "en/desde", translation: "Հայաստանում եմ արդեն մեկ տարի:" }
];

export const TENSE_QUIZ: TenseQuestion[] = [
  { id: 1, sentence: "Ես ուտում եմ", options: ["Como", "He comido", "Comeré"], correctAnswer: "Como" },
  { id: 2, sentence: "Ես կերել եմ", options: ["He comido", "Como", "Comí"], correctAnswer: "He comido" },
  { id: 3, sentence: "Դու խոսում ես", options: ["Hablas", "Has hablado", "Habla"], correctAnswer: "Hablas" },
  { id: 4, sentence: "Դու խոսել ես", options: ["Has hablado", "Hablas", "Habló"], correctAnswer: "Has hablado" },
  { id: 5, sentence: "Մենք ապրում ենք", options: ["Vivimos", "Hemos vivido", "Viven"], correctAnswer: "Vivimos" },
  { id: 6, sentence: "Մենք ապրել ենք", options: ["Hemos vivido", "Vivimos", "Habíamos vivido"], correctAnswer: "Hemos vivido" },
  { id: 7, sentence: "Նա գրում է", options: ["Escribe", "Ha escrito", "Escribió"], correctAnswer: "Escribe" },
  { id: 8, sentence: "Նա գրել է", options: ["Ha escrito", "Escribe", "Escrito"], correctAnswer: "Ha escrito" },
  { id: 9, sentence: "Նրանք անում են", options: ["Hacen", "Han hecho", "Hicieron"], correctAnswer: "Hacen" },
  { id: 10, sentence: "Նրանք արել են", options: ["Han hecho", "Hacen", "He hecho"], correctAnswer: "Han hecho" },
  { id: 11, sentence: "Ես տեսնում եմ", options: ["Veo", "He visto", "Visto"], correctAnswer: "Veo" },
  { id: 12, sentence: "Ես տեսել եմ", options: ["He visto", "Veo", "He vistas"], correctAnswer: "He visto" },
  { id: 13, sentence: "Նրանք վերադառնում են", options: ["Vuelven", "Han vuelto", "Volvieron"], correctAnswer: "Vuelven" },
  { id: 14, sentence: "Նրանք վերադարձել են", options: ["Han vuelto", "Vuelven", "Vuelto"], correctAnswer: "Han vuelto" },
  { id: 15, sentence: "Նա դնում է", options: ["Pone", "Ha puesto", "Puso"], correctAnswer: "Pone" },
  { id: 16, sentence: "Նա դրել է", options: ["Ha puesto", "Pone", "Puesto"], correctAnswer: "Ha puesto" },
  { id: 17, sentence: "Դուք ուտում եք", options: ["Coméis", "Habéis comido", "Comen"], correctAnswer: "Coméis" },
  { id: 18, sentence: "Դուք կերել եք", options: ["Habéis comido", "Coméis", "Comisteis"], correctAnswer: "Habéis comido" },
  { id: 19, sentence: "Ես գնում եմ", options: ["Voy", "He ido", "Vaya"], correctAnswer: "Voy" },
  { id: 20, sentence: "Ես գնացել եմ", options: ["He ido", "Voy", "Iba"], correctAnswer: "He ido" }
];

export const NUMBERS_QUIZ: NumberQuestion[] = [
  { id: 1, number: 120, spanish: "ciento veinte", options: ["ciento veinte", "mil veinte", "dos mil"] },
  { id: 2, number: 1997, spanish: "mil novecientos noventa y siete", options: ["mil novecientos noventa y siete", "mil novecientos noventa", "mil novecientos siete"] },
  { id: 3, number: 1990, spanish: "mil novecientos noventa", options: ["mil novecientos noventa", "mil novecientos nueve", "mil noventa"] },
  { id: 4, number: 2020, spanish: "dos mil veinte", options: ["dos mil veinte", "mil veinte", "dos mil"] },
  { id: 5, number: 100, spanish: "cien", options: ["cien", "ciento", "mil"] },
  { id: 6, number: 555, spanish: "quinientos cincuenta y cinco", options: ["quinientos cincuenta y cinco", "cinco mil", "quinientos cinco"] },
  { id: 7, number: 777, spanish: "setecientos setenta y siete", options: ["setecientos setenta y siete", "setecientos siete", "siete mil"] },
  { id: 8, number: 888, spanish: "ochocientos ochenta y ocho", options: ["ochocientos ochenta y ocho", "ochocientos ocho", "ocho mil"] },
  { id: 9, number: 1000, spanish: "mil", options: ["mil", "un mil", "cien"] },
  { id: 10, number: 1500, spanish: "mil quinientos", options: ["mil quinientos", "quinientos mil", "mil cinco"] },
  { id: 11, number: 1111, spanish: "mil ciento once", options: ["mil ciento once", "mil once", "mil uno"] },
  { id: 12, number: 1234, spanish: "mil doscientos treinta y cuatro", options: ["mil doscientos treinta y cuatro", "mil trescientos", "mil doscientos"] },
  { id: 13, number: 1985, spanish: "mil novecientos ochenta y cinco", options: ["mil novecientos ochenta y cinco", "mil ochenta", "mil novecientos"] },
  { id: 14, number: 2000, spanish: "dos mil", options: ["dos mil", "dos mil uno", "mil dos"] },
  { id: 15, number: 2024, spanish: "dos mil veinticuatro", options: ["dos mil veinticuatro", "dos mil cuarenta", "mil veinticuatro"] },
  { id: 16, number: 150, spanish: "ciento cincuenta", options: ["ciento cincuenta", "mil cincuenta", "cincuenta"] },
  { id: 17, number: 333, spanish: "trescientos treinta y tres", options: ["trescientos treinta y tres", "tres mil", "trescientos tres"] },
  { id: 18, number: 999, spanish: "novecientos noventa y nueve", options: ["novecientos noventa y nueve", "novecientos nueve", "nueve mil"] },
  { id: 19, number: 1010, spanish: "mil diez", options: ["mil diez", "mil cien", "diez mil"] },
  { id: 20, number: 1999, spanish: "mil novecientos noventa y nueve", options: ["mil novecientos noventa y nueve", "mil novecientos nueve", "dos mil"] }
];

export const CLOCK_QUIZ: ClockQuestion[] = [
  { id: 1, time: "01:00", options: ["Es la una", "Son las dos", "Es la una y media"], correctAnswer: "Es la una" },
  { id: 2, time: "02:15", options: ["Son las dos y cuarto", "Son las dos y diez", "Son las tres"], correctAnswer: "Son las dos y cuarto" },
  { id: 3, time: "03:30", options: ["Son las tres y media", "Son las tres menos cuarto", "Es la una"], correctAnswer: "Son las tres y media" },
  { id: 4, time: "04:45", options: ["Son las cinco menos cuarto", "Son las cuatro y cuarto", "Son las cinco"], correctAnswer: "Son las cinco menos cuarto" },
  { id: 5, time: "12:00", options: ["Es mediodía", "Es medianoche", "Son las doce"], correctAnswer: "Es mediodía" },
  { id: 6, time: "06:00", options: ["Son las seis", "Son las siete", "Es la una"], correctAnswer: "Son las seis" },
  { id: 7, time: "07:10", options: ["Son las siete y diez", "Son las siete menos diez", "Son las ocho"], correctAnswer: "Son las siete y diez" },
  { id: 8, time: "08:20", options: ["Son las ocho y veinte", "Son las ocho y cuarto", "Son las nueve"], correctAnswer: "Son las ocho y veinte" },
  { id: 9, time: "09:40", options: ["Son las diez menos veinte", "Son las nueve y veinte", "Son las diez"], correctAnswer: "Son las diez menos veinte" },
  { id: 10, time: "10:50", options: ["Son las once menos diez", "Son las diez", "Son las once"], correctAnswer: "Son las once menos diez" },
  { id: 11, time: "11:05", options: ["Son las once y cinco", "Son las doce", "Es la una"], correctAnswer: "Son las once y cinco" },
  { id: 12, time: "05:15", options: ["Son las cinco y cuarto", "Son las seis", "Es la una"], correctAnswer: "Son las cinco y cuarto" },
  { id: 13, time: "04:30", options: ["Son las cuatro y media", "Son las cinco", "Son las tres"], correctAnswer: "Son las cuatro y media" },
  { id: 14, time: "01:45", options: ["Son las dos menos cuarto", "Es la una y cuarto", "Son las dos"], correctAnswer: "Son las dos menos cuarto" },
  { id: 15, time: "00:00", options: ["Es medianoche", "Es mediodía", "Son las doce"], correctAnswer: "Es medianoche" }
];
