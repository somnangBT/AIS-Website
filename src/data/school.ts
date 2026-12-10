// All public facts about AIS in one place. Content comes from the
// school's own Facebook page and its real curriculum file — do not add
// fees, founding year, or headcounts here; the school has not published
// them, and visitors are told to contact the school instead.

export const SCHOOL = {
  nameKm: "សាលាអន្តរជាតិ អតិជាតបុត្ត",
  nameEn: "Atijataputta International School",
  shortName: "AIS",
  motto: [
    { km: "វិន័យ", en: "Discipline" },
    { km: "ឌីស៊ីប្លីន", en: "Diligence" },
    { km: "សប្បុរស", en: "Integrity" },
    { km: "កតញ្ញូ", en: "Gratitude" },
  ],
  locationKm: "ភូមិឈើទាល ឃុំឬស្សីស្រុក ស្រុកពាមជរ ខេត្តព្រៃវែង (ខាងជើងវត្តកោះអណ្ដែត)",
  directorPhoneDisplay: "085 36 12 00",
  directorPhoneHref: "tel:+85585361200",
  managerPhoneDisplay: "076 552 18 32",
  managerPhoneHref: "tel:+855765521832",
  email: "phatphern1996@gmail.com",
  telegram: "https://t.me/ruralschool",
  facebook: "https://www.facebook.com/profile.php?id=61552359674989",
  // Map pin: Wat Koh Andaet — the school is immediately north of the wat.
  mapEmbedUrl:
    "https://www.google.com/maps?q=10.993285,105.283691&z=15&output=embed",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=10.993285,105.283691",
};

export const ENGLISH_GROUPS: {
  title: string;
  levels: { name: string; books: string }[];
}[] = [
  {
    title: "កម្រិតកុមារ",
    levels: [
      { name: "K.I", books: "World Phonics 1 · World Phonics 2 · World Phonics 3" },
      { name: "K.II", books: "World Phonics 4 · World Phonics 5 · English for Kids" },
      {
        name: "K.III",
        books: "Everybody Up Starter · Everybody Up 1 · Everybody Up 2",
      },
    ],
  },
  {
    title: "កម្រិតមូលដ្ឋាន — English for Basic Class",
    levels: [
      {
        name: "Level 1",
        books: "Essential English for Basic Class · Everybody Up 3 · Everybody Up 4",
      },
      {
        name: "Level 2",
        books: "Everybody Up 5 · Family & Friends 1 + Grammar 1 · Everybody Up 6",
      },
      {
        name: "Level 3",
        books:
          "Family & Friends 2 + Grammar 2 · Intro Interchange · Family & Friends 3 + Grammar 3",
      },
    ],
  },
  {
    title: "កម្រិតវិទ្យាល័យ — English for High School Student",
    levels: [
      { name: "Level 1", books: "Family & Friends 4 · Interchange L1" },
      { name: "Level 2", books: "Family & Friends 5 · Interchange L2" },
      { name: "Level 3", books: "Family & Friends 6 · Interchange L3" },
    ],
  },
];

export const COMPUTER_COURSES: string[] = [
  "MS Word 2019",
  "MS Excel 2019",
  "MS PowerPoint 2019",
  "មូលដ្ឋាន Google — Sheets · Docs · Drive",
  "មូលដ្ឋាន AI (Basic AI)",
];

export const COMPUTER_SHIFTS: { name: string; time: string }[] = [
  { name: "វេនព្រឹក", time: "07:00 – 11:00" },
  { name: "វេនរសៀល", time: "13:00 – 17:00" },
  { name: "វេនយប់", time: "18:00 – 19:45" },
];

// Real photos from the school's own Facebook posts (saved in
// public/photos). Web-size versions — keep display sizes moderate.
export const GALLERY_PHOTOS: { src: string; alt: string; caption: string }[] = [
  {
    src: "/photos/ceremony-speech.jpg",
    alt: "កម្មវិធីចែកវិញ្ញាបនបត្ររបស់សាលា",
    caption: "កម្មវិធីចែកវិញ្ញាបនបត្រ លើកទី ៦ · ២០២៦",
  },
  {
    src: "/photos/ceremony-certificate-1.jpg",
    alt: "សិស្សទទួលវិញ្ញាបនបត្រ",
    caption: "កម្មវិធីចែកវិញ្ញាបនបត្រ លើកទី ៦ · ២០២៦",
  },
  {
    src: "/photos/ceremony-certificate-2.jpg",
    alt: "សិស្សកាន់វិញ្ញាបនបត្រ",
    caption: "កម្មវិធីចែកវិញ្ញាបនបត្រ លើកទី ៦ · ២០២៦",
  },
  {
    src: "/photos/ceremony-certificate-3.jpg",
    alt: "សិស្សទទួលវិញ្ញាបនបត្រពីព្រះសង្ឃ",
    caption: "កម្មវិធីចែកវិញ្ញាបនបត្រ លើកទី ៦ · ២០២៦",
  },
  {
    src: "/photos/ceremony-monk-mic.jpg",
    alt: "ព្រះសង្ឃកំពុងមានព្រះបន្ទូលក្នុងកម្មវិធី",
    caption: "កម្មវិធីចែកវិញ្ញាបនបត្រ លើកទី ៦ · ២០២៦",
  },
  {
    src: "/photos/director-graduation-group.jpg",
    alt: "រូបក្រុមក្នុងពិធីប្រគល់សញ្ញាបត្រ",
    caption: "ពិធីប្រគល់សញ្ញាបត្រ នៅសាកលវិទ្យាល័យបញ្ញាសាស្ត្រ · ២០២៦",
  },
  {
    src: "/photos/classroom-work.jpg",
    alt: "សិស្សកំពុងរៀនកុំព្យូទ័រ",
    caption: "ថ្នាក់កុំព្យូទ័រចុងសប្ដាហ៍",
  },
];
