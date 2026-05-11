// Medicine database — static data, edit this file to add/remove medicines.
// Replaces base44.entities.Medicine.list() with a simple JS array.
//
// Schema matches the original base44 Medicine entity:
//   - id, name_de, name_en, description_de, description_en
//   - usage_de, usage_en, category, age_groups[], warnings_de, warnings_en, image_url
//
// Categories: Schmerzmittel, Erkältung, Magen-Darm, Allergie,
//             Fieber, Vitamine, Antibiotika, Sonstiges

export const MEDICINES = [
  {
    id: 'm-001',
    name_de: 'Paracetamol',
    name_en: 'Paracetamol (Acetaminophen)',
    category: 'Schmerzmittel',
    description_de:
      'Schmerzmittel und Fiebersenker. Wirkt gegen leichte bis mittlere Schmerzen wie Kopfschmerzen, Zahnschmerzen und Fieber.',
    description_en:
      'Pain reliever and fever reducer. Used for mild to moderate pain such as headaches, toothaches, and fever.',
    usage_de: 'Mit ausreichend Wasser einnehmen. Mindestens 4 Stunden Abstand zwischen den Dosen.',
    usage_en: 'Take with plenty of water. Allow at least 4 hours between doses.',
    warnings_de:
      'Maximale Tagesdosis nicht überschreiten. Nicht mit Alkohol kombinieren. Bei Leberproblemen Arzt fragen.',
    warnings_en:
      'Do not exceed maximum daily dose. Do not combine with alcohol. Consult a doctor if you have liver problems.',
    image_url: '',
    age_groups: [
      { age_range_de: 'Säugling (0-1 Jahr)', age_range_en: 'Infant (0-1 year)', dosage_de: 'Nur nach ärztlicher Anweisung', dosage_en: 'Only as directed by a doctor', allowed: false },
      { age_range_de: 'Kleinkind (1-5 Jahre)', age_range_en: 'Toddler (1-5 years)', dosage_de: '10-15 mg/kg, max. 4x täglich', dosage_en: '10-15 mg/kg, max 4x daily', allowed: true },
      { age_range_de: 'Kind (6-12 Jahre)', age_range_en: 'Child (6-12 years)', dosage_de: '250-500 mg, max. 4x täglich', dosage_en: '250-500 mg, max 4x daily', allowed: true },
      { age_range_de: 'Erwachsener', age_range_en: 'Adult', dosage_de: '500-1000 mg, max. 4 g/Tag', dosage_en: '500-1000 mg, max 4 g/day', allowed: true },
    ],
  },
  {
    id: 'm-002',
    name_de: 'Ibuprofen',
    name_en: 'Ibuprofen',
    category: 'Schmerzmittel',
    description_de:
      'Schmerzmittel, Fiebersenker und Entzündungshemmer. Hilft bei Schmerzen, Fieber und Entzündungen.',
    description_en:
      'Pain reliever, fever reducer, and anti-inflammatory. Used for pain, fever, and inflammation.',
    usage_de: 'Während oder nach einer Mahlzeit mit Wasser einnehmen.',
    usage_en: 'Take during or after a meal with water.',
    warnings_de: 'Nicht bei Magengeschwüren. Vorsicht bei Asthma. Nicht in der Spätschwangerschaft.',
    warnings_en: 'Do not use with stomach ulcers. Caution with asthma. Avoid in late pregnancy.',
    image_url: '',
    age_groups: [
      { age_range_de: 'Säugling (0-6 Monate)', age_range_en: 'Infant (0-6 months)', dosage_de: 'Nicht geeignet', dosage_en: 'Not suitable', allowed: false },
      { age_range_de: 'Kleinkind (6 Monate - 5 Jahre)', age_range_en: 'Toddler (6 months - 5 years)', dosage_de: '7-10 mg/kg, max. 3x täglich', dosage_en: '7-10 mg/kg, max 3x daily', allowed: true },
      { age_range_de: 'Kind (6-12 Jahre)', age_range_en: 'Child (6-12 years)', dosage_de: '200-400 mg, max. 3x täglich', dosage_en: '200-400 mg, max 3x daily', allowed: true },
      { age_range_de: 'Erwachsener', age_range_en: 'Adult', dosage_de: '400 mg, max. 1200 mg/Tag', dosage_en: '400 mg, max 1200 mg/day', allowed: true },
    ],
  },
  {
    id: 'm-003',
    name_de: 'Cetirizin',
    name_en: 'Cetirizine',
    category: 'Allergie',
    description_de:
      'Antihistaminikum gegen Allergien wie Heuschnupfen, Nesselsucht und allergische Hautreaktionen.',
    description_en: 'Antihistamine for allergies such as hay fever, hives, and allergic skin reactions.',
    usage_de: 'Einmal täglich, vorzugsweise abends. Kann müde machen.',
    usage_en: 'Once daily, preferably in the evening. May cause drowsiness.',
    warnings_de: 'Kann Müdigkeit verursachen. Vorsicht beim Autofahren.',
    warnings_en: 'May cause drowsiness. Caution when driving.',
    image_url: '',
    age_groups: [
      { age_range_de: 'Unter 2 Jahre', age_range_en: 'Under 2 years', dosage_de: 'Nicht empfohlen', dosage_en: 'Not recommended', allowed: false },
      { age_range_de: '2-6 Jahre', age_range_en: '2-6 years', dosage_de: '2,5 mg 2x täglich', dosage_en: '2.5 mg twice daily', allowed: true },
      { age_range_de: '6-12 Jahre', age_range_en: '6-12 years', dosage_de: '5 mg 1-2x täglich', dosage_en: '5 mg 1-2x daily', allowed: true },
      { age_range_de: 'Erwachsener', age_range_en: 'Adult', dosage_de: '10 mg 1x täglich', dosage_en: '10 mg once daily', allowed: true },
    ],
  },
  {
    id: 'm-004',
    name_de: 'Vitamin D3',
    name_en: 'Vitamin D3',
    category: 'Vitamine',
    description_de:
      'Wichtig für Knochen, Zähne und Immunsystem. Wird bei Sonnenmangel oft als Ergänzung empfohlen.',
    description_en:
      'Essential for bones, teeth, and immune system. Often recommended as a supplement when sun exposure is limited.',
    usage_de: 'Mit einer fetthaltigen Mahlzeit einnehmen für bessere Aufnahme.',
    usage_en: 'Take with a fatty meal for better absorption.',
    warnings_de: 'Überdosierung vermeiden. Bei Nierensteinen Arzt fragen.',
    warnings_en: 'Avoid overdose. Consult a doctor if you have kidney stones.',
    image_url: '',
    age_groups: [
      { age_range_de: 'Säugling (0-1 Jahr)', age_range_en: 'Infant (0-1 year)', dosage_de: '400-500 IE täglich', dosage_en: '400-500 IU daily', allowed: true },
      { age_range_de: 'Kind (1-12 Jahre)', age_range_en: 'Child (1-12 years)', dosage_de: '600 IE täglich', dosage_en: '600 IU daily', allowed: true },
      { age_range_de: 'Erwachsener', age_range_en: 'Adult', dosage_de: '800-2000 IE täglich', dosage_en: '800-2000 IU daily', allowed: true },
    ],
  },
  {
    id: 'm-005',
    name_de: 'Loperamid',
    name_en: 'Loperamide',
    category: 'Magen-Darm',
    description_de:
      'Mittel gegen Durchfall. Verlangsamt die Darmtätigkeit und reduziert den Flüssigkeitsverlust.',
    description_en: 'Anti-diarrhea medication. Slows intestinal activity and reduces fluid loss.',
    usage_de: 'Nach jedem flüssigen Stuhl einnehmen. Viel Flüssigkeit trinken.',
    usage_en: 'Take after each loose stool. Drink plenty of fluids.',
    warnings_de: 'Nicht bei blutigem Durchfall oder hohem Fieber. Maximal 2 Tage ohne Arzt.',
    warnings_en: 'Do not use with bloody diarrhea or high fever. Maximum 2 days without doctor.',
    image_url: '',
    age_groups: [
      { age_range_de: 'Unter 12 Jahre', age_range_en: 'Under 12 years', dosage_de: 'Nur nach ärztlicher Anweisung', dosage_en: 'Only as directed by a doctor', allowed: false },
      { age_range_de: 'Erwachsener', age_range_en: 'Adult', dosage_de: '2 mg nach jedem Stuhl, max. 8 mg/Tag', dosage_en: '2 mg after each stool, max 8 mg/day', allowed: true },
    ],
  },
  {
    id: 'm-006',
    name_de: 'Nasenspray (Xylometazolin)',
    name_en: 'Nasal Spray (Xylometazoline)',
    category: 'Erkältung',
    description_de:
      'Abschwellendes Nasenspray bei verstopfter Nase durch Erkältung oder Allergien.',
    description_en: 'Decongestant nasal spray for blocked nose due to cold or allergies.',
    usage_de: '1-2 Sprühstöße pro Nasenloch, max. 3x täglich.',
    usage_en: '1-2 sprays per nostril, max 3x daily.',
    warnings_de: 'Nicht länger als 7 Tage anwenden — Gewöhnungseffekt!',
    warnings_en: 'Do not use longer than 7 days — risk of dependency!',
    image_url: '',
    age_groups: [
      { age_range_de: 'Unter 2 Jahre', age_range_en: 'Under 2 years', dosage_de: 'Spezielle Kinderversion verwenden', dosage_en: 'Use child-specific version', allowed: false },
      { age_range_de: 'Kind (2-12 Jahre)', age_range_en: 'Child (2-12 years)', dosage_de: 'Kinderversion 0,05%, 1 Sprühstoß', dosage_en: 'Child version 0.05%, 1 spray', allowed: true },
      { age_range_de: 'Erwachsener', age_range_en: 'Adult', dosage_de: '0,1% Lösung, 1-2 Sprühstöße', dosage_en: '0.1% solution, 1-2 sprays', allowed: true },
    ],
  },
];

// Drop-in replacement for base44.entities.Medicine.list()
export const MedicineDB = {
  list: () => Promise.resolve(MEDICINES),
  get: (id) => Promise.resolve(MEDICINES.find((m) => m.id === id) || null),
};
