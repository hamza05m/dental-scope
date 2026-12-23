/** Russian quiz clues. Connected from quiz.ts. Draft, like the originals. */
import type { ToothType } from '../anatomy/types';

export const QUIZ_HINTS_RU: Record<ToothType, string> = {
  'central-incisor': 'Передний зуб с широким прямым режущим краем.',
  'lateral-incisor': 'Резец рядом с центральным, с более округлым контуром.',
  canine: 'Зуб на углу зубной дуги с одним длинным острым бугром.',
  'first-premolar': 'Премоляр, у которого наружный (щёчный) бугор явно крупнее.',
  'second-premolar': 'Премоляр, бугры которого более равны по размеру, чем у первого премоляра.',
  'first-molar': 'Самый крупный зуб своего ряда, с широкой коронкой и двумя или тремя хорошо расходящимися корнями.',
  'second-molar': 'Моляр позади первого, чуть меньше, с более сближенными корнями.',
  'third-molar': 'Последний зуб ряда, самый изменчивый по форме.',
};
