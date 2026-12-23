/** Russian anatomical names. Connected from anatomy.ts. Draft: check against an atlas. */
export const TYPE_NAMES_RU = {
  'central-incisor': 'центральный резец', 'lateral-incisor': 'латеральный резец', canine: 'клык',
  'first-premolar': 'первый премоляр', 'second-premolar': 'второй премоляр',
  'first-molar': 'первый моляр', 'second-molar': 'второй моляр', 'third-molar': 'третий моляр',
};
export const TYPE_PLURALS_RU = {
  'central-incisor': 'Центральные резцы', 'lateral-incisor': 'Латеральные резцы', canine: 'Клыки',
  'first-premolar': 'Первые премоляры', 'second-premolar': 'Вторые премоляры',
  'first-molar': 'Первые моляры', 'second-molar': 'Вторые моляры', 'third-molar': 'Третьи моляры',
};
export const PART_NAMES_RU = {
  crown: 'Коронка', root: 'Корень', roots: 'Корни', enamel: 'Эмаль', dentin: 'Дентин',
  'dentin-coronal': 'Коронковый дентин', 'dentin-radicular': 'Корневой дентин', cementum: 'Цемент',
  pulp: 'Пульпа зуба', 'pulp-chamber': 'Пульповая камера', pdl: 'Периодонтальная связка',
  'root-canal': 'Корневой канал', 'root-canals': 'Корневые каналы', cej: 'Эмалево-цементная граница', apex: 'Верхушка корня',
};
export const PART_SHORT_RU = { pdl: 'ПДС', cej: 'ЭЦГ', apex: 'Верхушка', 'apical-foramen': 'Апикальное отверстие', 'pulp-horn': 'Рог пульпы', canal: 'Канал' };

export const SIDE_WORD_RU = { right: 'справа', left: 'слева' };

export const EXACT_RU: Record<string, string> = {
  'trigeminal-nerves': 'Тройничные нервы (V)', 'facial-nerves': 'Лицевые нервы (VII)', 'lower-cranial-nerves': 'Черепные нервы IX, X и XII',
  'dental-anatomy': 'Анатомия зубов', maxilla: 'Верхняя челюсть', 'maxillary-alveolar-process': 'Альвеолярный отросток верхней челюсти',
  'maxillary-sinus': 'Верхнечелюстные пазухи', 'maxillary-dentition': 'Верхний зубной ряд',
  'upper-right-quadrant': 'Верхний правый квадрант', 'upper-left-quadrant': 'Верхний левый квадрант',
  'lower-left-quadrant': 'Нижний левый квадрант', 'lower-right-quadrant': 'Нижний правый квадрант',
  mandible: 'Нижняя челюсть', 'mandible-body': 'Тело и ветви нижней челюсти', 'mandibular-alveolar-process': 'Альвеолярная часть нижней челюсти',
  'mandibular-dentition': 'Нижний зубной ряд', periodontium: 'Пародонт', gingiva: 'Десна', 'gingiva-upper': 'Десна верхней челюсти', 'gingiva-lower': 'Десна нижней челюсти',
  neurovascular: 'Нервы и сосуды', nerves: 'Нервы', 'mandibular-nerve-branches': 'Ветви нижнечелюстного нерва (V3)', 'maxillary-nerve-branches': 'Ветви верхнечелюстного нерва (V2)',
  vessels: 'Кровеносные сосуды', 'arterial-supply': 'Артерии', 'venous-drainage': 'Вены', tmj: 'Височно-нижнечелюстные суставы',
  skull: 'Череп (контекст)', 'frontal-bone': 'Лобная кость', 'occipital-bone': 'Затылочная кость', 'sphenoid-bone': 'Клиновидная кость',
  'ethmoid-bone': 'Решётчатая кость', vomer: 'Сошник', 'hyoid-bone': 'Подъязычная кость',
  muscles: 'Жевательные мышцы и мышцы вокруг рта', 'orbicularis-oris': 'Круговая мышца рта',
};

export const SIDED_RU: Record<string, string> = {
  maxilla: 'Верхняя челюсть', 'maxillary-alveolar-process': 'Альвеолярный отросток верхней челюсти', 'maxillary-sinus': 'Верхнечелюстная пазуха',
  'mandibular-condyle': 'Мыщелок нижней челюсти', 'mandibular-foramen': 'Отверстие нижней челюсти', 'mental-foramen': 'Подбородочное отверстие',
  'inferior-alveolar-nerve': 'Нижний альвеолярный нерв', 'mental-nerve': 'Подбородочный нерв', 'incisive-nerve': 'Резцовый нерв', 'lingual-nerve': 'Язычный нерв',
  'infraorbital-nerve': 'Подглазничный нерв', 'posterior-superior-alveolar-nerve': 'Задние верхние альвеолярные ветви',
  'middle-superior-alveolar-nerve': 'Средняя верхняя альвеолярная ветвь', 'anterior-superior-alveolar-nerve': 'Передние верхние альвеолярные ветви',
  'greater-palatine-nerve': 'Большой нёбный нерв', 'nasopalatine-nerve': 'Носонёбный нерв',
  'inferior-alveolar-artery': 'Нижняя альвеолярная артерия', 'inferior-alveolar-vein': 'Нижняя альвеолярная вена',
  'trigeminal-nerve': 'Тройничный нерв (V)', 'mandibular-nerve': 'Нижнечелюстной нерв (V3)', 'maxillary-nerve': 'Верхнечелюстной нерв (V2)', 'buccal-nerve': 'Щёчный нерв',
  'external-carotid-artery': 'Наружная сонная артерия', 'maxillary-artery': 'Верхнечелюстная артерия',
  'posterior-superior-alveolar-artery': 'Задняя верхняя альвеолярная артерия', 'descending-palatine-artery': 'Нисходящая нёбная артерия',
  'buccal-artery': 'Щёчная артерия', 'facial-artery': 'Лицевая артерия', 'pterygoid-plexus': 'Крыловидное венозное сплетение',
  'maxillary-vein': 'Верхнечелюстная вена', 'retromandibular-vein': 'Занижнечелюстная вена', 'facial-vein': 'Лицевая вена', 'internal-jugular-vein': 'Внутренняя яремная вена',
  tmj: 'Височно-нижнечелюстной сустав', 'articular-disc': 'Суставной диск', 'articular-fossa': 'Нижнечелюстная ямка',
  'temporal-bone': 'Височная кость', 'zygomatic-bone': 'Скуловая кость', 'palatine-bone': 'Нёбная кость', 'parietal-bone': 'Теменная кость',
  'nasal-bone': 'Носовая кость', 'lacrimal-bone': 'Слёзная кость', 'inferior-nasal-concha': 'Нижняя носовая раковина',
  masseter: 'Жевательная мышца', 'masseter-superficial': 'Жевательная мышца, поверхностная часть', 'masseter-deep': 'Жевательная мышца, глубокая часть',
  'lateral-pterygoid': 'Латеральная крыловидная мышца', 'lateral-pterygoid-upper': 'Латеральная крыловидная мышца, верхняя головка',
  'lateral-pterygoid-lower': 'Латеральная крыловидная мышца, нижняя головка', temporalis: 'Височная мышца',
  'medial-pterygoid': 'Медиальная крыловидная мышца', buccinator: 'Щёчная мышца', mentalis: 'Подбородочная мышца',
};
