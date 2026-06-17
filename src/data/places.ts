export type Place = {
  id: number
  title: string
  description: string
  image: string
  category: string
}

export const places: Place[] = [
  {
    id: 1,
    title: 'Золотой мост',
    description: 'Главный символ Владивостока — вантовый мост через бухту Золотой Рог.',
    image: 'https://images.unsplash.com/photo-1601000937973-1d5a78a2a82a?w=800',
    category: 'Достопримечательность',
  },
  {
    id: 2,
    title: 'Маяк Токаревская кошка',
    description: 'Живописный маяк на узкой песчаной косе, уходящей в море.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
    category: 'Природа',
  },
  {
    id: 3,
    title: 'Остров Русский',
    description: 'Кампус ДВФУ, океанариум и нетронутые бухты прямо у города.',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
    category: 'Природа',
  },
  {
    id: 4,
    title: 'Сопка Орлиное Гнездо',
    description: 'Лучшая панорама города, мостов и бухты с высоты.',
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800',
    category: 'Смотровая',
  },
  {
    id: 5,
    title: 'Набережная Цесаревича',
    description: 'Современная прогулочная зона у воды с кафе и видом на верфь.',
    image: 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?w=800',
    category: 'Прогулки',
  },
  {
    id: 6,
    title: 'Океанариум на Русском',
    description: 'Один из крупнейших океанариумов России с тоннелем под водой.',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
    category: 'Развлечения',
  },
]
