import {defineField, defineType} from 'sanity'

/** One letter of gratitude or award: shown on the «Досвід» page, hidden while there are none. */
export default defineType({
  name: 'thanksLetter',
  title: 'Подяки та нагороди',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Скан або фото листа',
      type: 'image',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Від кого',
      description: 'Організація або людина, наприклад «Національна асоціація адвокатів України».',
      type: 'localizedString',
    }),
    defineField({
      name: 'caption',
      title: 'Підпис',
      description: 'За що подяка чи нагорода і рік, наприклад «З нагоди Дня адвокатури, 2020».',
      type: 'localizedString',
    }),
    defineField({
      name: 'order',
      title: 'Порядок',
      description: 'Менше число — вище. Порожньо — нові листи першими.',
      type: 'number',
    }),
  ],
  preview: {
    select: {author: 'author.uk', caption: 'caption.uk', media: 'image'},
    prepare: ({author, caption, media}) => ({
      title: author || caption || 'Подяка',
      subtitle: author ? caption : undefined,
      media,
    }),
  },
  orderings: [{title: 'Порядок', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
})
