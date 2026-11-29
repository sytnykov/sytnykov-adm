import {defineField, defineType} from 'sanity'

/**
 * One document «Налаштування сайту»: contacts, social links, Google reviews
 * and the video business card. Empty fields fall back to the site defaults.
 */
export default defineType({
  name: 'siteSettings',
  title: 'Налаштування сайту',
  type: 'document',
  groups: [
    {name: 'contacts', title: 'Контакти', default: true},
    {name: 'social', title: 'Соцмережі'},
    {name: 'trust', title: 'Відгуки й відео'},
  ],
  fields: [
    defineField({
      name: 'phone',
      group: 'contacts',
      title: 'Телефон',
      description: 'Напр. +380 66 255 54 86',
      type: 'string',
    }),
    defineField({
      name: 'email',
      group: 'contacts',
      title: 'E-mail',
      type: 'string',
      validation: (r) => r.email(),
    }),
    ...(
      [
        ['telegram', 'Telegram'],
        ['facebook', 'Facebook'],
        ['linkedin', 'LinkedIn'],
        ['youtube', 'YouTube'],
        ['instagram', 'Instagram'],
        ['tiktok', 'TikTok'],
      ] as const
    ).map(([name, title]) =>
      defineField({
        name,
        group: 'social',
        title,
        description: 'Порожньо — іконка не показується на сайті',
        type: 'url',
      }),
    ),
    defineField({
      name: 'googleReviewsUrl',
      group: 'trust',
      title: 'Посилання на відгуки Google (Google Мій бізнес)',
      description: 'Кнопка «Відгуки в Google» зʼявиться у футері та на сторінці контактів',
      type: 'url',
    }),
    defineField({
      name: 'videoCard',
      group: 'trust',
      title: 'Відеовізитка на головній',
      type: 'object',
      fields: [
        defineField({name: 'url', title: 'Посилання YouTube', type: 'url'}),
        defineField({name: 'title', title: 'Заголовок', type: 'localizedString'}),
        defineField({name: 'caption', title: 'Підпис', type: 'localizedText'}),
        defineField({
          name: 'uploadDate',
          title: 'Дата публікації відео на YouTube',
          description: 'Потрібна Google для мікророзмітки відео',
          type: 'date',
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Налаштування сайту'})},
})
