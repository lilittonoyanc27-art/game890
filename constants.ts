export interface Conjugation {
  subject: string;
  form: string;
}

export interface VerbTheory {
  verb: string;
  meaning: string;
  conjugations: Conjugation[];
}

export interface PedroQuestion {
  id: string;
  prompt: string;
  choices: string[];
  target: string;
  translation: string;
}

export const VERB_THEORY: VerbTheory[] = [
  {
    verb: 'Oír',
    meaning: 'To hear (perceiving sounds)',
    conjugations: [
      { subject: 'Yo', form: 'oigo' },
      { subject: 'Tú', form: 'oyes' },
      { subject: 'Él/Ella', form: 'oye' },
      { subject: 'Nosotros', form: 'oímos' },
      { subject: 'Ellos/Ellas', form: 'oyen' }
    ]
  },
  {
    verb: 'Escuchar',
    meaning: 'To listen (paying attention)',
    conjugations: [
      { subject: 'Yo', form: 'escucho' },
      { subject: 'Tú', form: 'escuchas' },
      { subject: 'Él/Ella', form: 'escucha' },
      { subject: 'Nosotros', form: 'escuchamos' },
      { subject: 'Ellos/Ellas', form: 'escuchan' }
    ]
  }
];

export const PEDRO_QUESTIONS: PedroQuestion[] = [
  { id: '1', prompt: 'Yo ___ música clásica.', choices: ['oigo', 'escucho'], target: 'escucho', translation: 'Ես դասական երաժշտություն եմ լսում:' },
  { id: '2', prompt: '¿Tú ___ ese ruido?', choices: ['oyes', 'escuchas'], target: 'oyes', translation: 'Դու լսո՞ւմ ես այդ աղմուկը:' },
  { id: '3', prompt: 'Ella ___ al profesor.', choices: ['oye', 'escucha'], target: 'escucha', translation: 'Նա լսում է (ուշադիր) ուսուցչին:' },
  { id: '4', prompt: 'Nosotros ___ los pájaros.', choices: ['oímos', 'escuchamos'], target: 'oímos', translation: 'Մենք լսում ենք թռչունների ձայնը:' },
  { id: '5', prompt: 'Ellos ___ el secreto.', choices: ['oyen', 'escuchan'], target: 'oyen', translation: 'Նրանք լսում են գաղտնիքը (պատահաբար):' },
  { id: '6', prompt: 'Yo no ___ nada.', choices: ['oigo', 'escucho'], target: 'oigo', translation: 'Ես ոչինչ չեմ լսում:' },
  { id: '7', prompt: '¿Me ___?', choices: ['oyes', 'escuchas'], target: 'oyes', translation: 'Ինձ լսո՞ւմ ես:' },
  { id: '8', prompt: 'Pedro está ___ la radio.', choices: ['oyendo', 'escuchando'], target: 'escuchando', translation: 'Պեդրոն ռադիո է լսում:' },
  { id: '9', prompt: 'Tú ___ con atención.', choices: ['oyes', 'escuchas'], target: 'escuchas', translation: 'Դու ուշադրությամբ ես լսում:' },
  { id: '10', prompt: '¿Nosotros ___ la televisión?', choices: ['oímos', 'escuchamos'], target: 'escuchamos', translation: 'Մենք հեռուստացու՞յց ենք լսում/դիտում:' },
  { id: '11', prompt: 'Pedro ___ pasos en el pasillo.', choices: ['oye', 'escucha'], target: 'oye', translation: 'Պեդրոն քայլերի ձայն է լսում միջանցքում:' },
  { id: '12', prompt: 'Ellos ___ las noticias.', choices: ['oyen', 'escuchan'], target: 'escuchan', translation: 'Նրանք լուրերն են լսում:' },
  { id: '13', prompt: '¿Él ___ lo que digo?', choices: ['oye', 'escucha'], target: 'oye', translation: 'Նա լսու՞մ է այն, ինչ ես ասում եմ:' },
  { id: '14', prompt: 'Yo ___ un grito.', choices: ['oigo', 'escucho'], target: 'oigo', translation: 'Ես ճիչ լսեցի (լսում եմ):' },
  { id: '15', prompt: '¿Queréis ___ este CD?', choices: ['oír', 'escuchar'], target: 'escuchar', translation: 'Ուզո՞ւմ եք լսել այս CD-ն:' }
];

export const PEDRO_IMAGE = 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=800&auto=format&fit=crop';
