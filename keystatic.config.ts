import { collection, config, fields, singleton } from '@keystatic/core';

const repo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO as `${string}/${string}` | undefined;

export default config({
  storage: repo ? { kind: 'github', repo } : { kind: 'local' },
  ui: {
    brand: { name: 'CJIG website' },
    navigation: { News: ['articles', 'videos'], Organisation: ['people', 'home', 'settings'] },
  },
  collections: {
    articles: collection({
      label: 'Articles and press releases',
      slugField: 'title',
      path: 'content/articles/*/',
      entryLayout: 'content',
      columns: ['date', 'type'],
      format: { contentField: 'body' },
      schema: {
        title: fields.slug({ name: { label: 'Title', validation: { isRequired: true } } }),
        type: fields.select({
          label: 'Type',
          options: [
            { label: 'Article', value: 'article' },
            { label: 'Press release', value: 'press-release' },
          ],
          defaultValue: 'article',
        }),
        date: fields.date({ label: 'Date', defaultValue: { kind: 'today' }, validation: { isRequired: true } }),
        summary: fields.text({
          label: 'Summary',
          description: 'One or two sentences, shown on the card.',
          multiline: true,
          validation: { isRequired: true, length: { max: 260 } },
        }),
        image: fields.image({
          label: 'Cover photo',
          description: 'Optional. Without a photo, the card uses the cover text below on a brand colour.',
          directory: 'public/images/articles',
          publicPath: '/images/articles/',
        }),
        imageAlt: fields.text({ label: 'Photo description', description: 'For people who cannot see the photo.' }),
        coverText: fields.text({ label: 'Cover text', description: 'A short figure or phrase, such as 70% or 1937.' }),
        coverCaption: fields.text({ label: 'Cover caption' }),
        coverColour: fields.select({
          label: 'Cover colour',
          options: [
            { label: 'Navy', value: 'navy' },
            { label: 'Teal', value: 'teal' },
            { label: 'Aqua', value: 'aqua' },
            { label: 'Grey', value: 'grey' },
          ],
          defaultValue: 'navy',
        }),
        externalUrl: fields.url({
          label: 'Link to original',
          description: 'Used when the full text is somewhere else, such as LinkedIn or a newspaper.',
        }),
        externalLabel: fields.text({ label: 'Link text', defaultValue: 'Read on LinkedIn' }),
        body: fields.markdoc({
          label: 'Full text',
          description: 'If you leave this empty, the card opens the original link instead.',
          options: { image: { directory: 'public/images/articles', publicPath: '/images/articles/' } },
        }),
      },
    }),
    videos: collection({
      label: 'Videos',
      slugField: 'title',
      path: 'content/videos/*',
      schema: {
        title: fields.slug({ name: { label: 'Title', validation: { isRequired: true } } }),
        byline: fields.text({ label: 'Who and where', description: 'For example: Nick Opoku, Board Member, on The Law' }),
        url: fields.url({ label: 'YouTube link', validation: { isRequired: true } }),
        order: fields.integer({ label: 'Order', description: 'Lower numbers come first.', defaultValue: 1 }),
      },
    }),
    people: collection({
      label: 'People',
      slugField: 'name',
      path: 'content/people/*',
      columns: ['group', 'role'],
      schema: {
        name: fields.slug({ name: { label: 'Name', validation: { isRequired: true } } }),
        role: fields.text({ label: 'Title' }),
        group: fields.select({
          label: 'Group',
          options: [
            { label: 'Board', value: 'board' },
            { label: 'Executive Director', value: 'director' },
            { label: 'Staff', value: 'staff' },
          ],
          defaultValue: 'board',
        }),
        photo: fields.image({ label: 'Portrait', directory: 'public/images/people', publicPath: '/images/people/' }),
        linkedin: fields.url({ label: 'LinkedIn link' }),
        bio: fields.text({ label: 'Biography', multiline: true }),
        order: fields.integer({ label: 'Order', description: 'Lower numbers come first.', defaultValue: 1 }),
      },
    }),
  },
  singletons: {
    home: singleton({
      label: 'Home page',
      path: 'content/home',
      schema: {
        slides: fields.array(
          fields.object({
            image: fields.image({
              label: 'Photo',
              directory: 'public/images/photos',
              publicPath: '/images/photos/',
              validation: { isRequired: true },
            }),
            alt: fields.text({ label: 'Photo description' }),
            credit: fields.text({ label: 'Credit', description: 'For example: CDD-Ghana' }),
            position: fields.text({
              label: 'Focus point',
              description: 'Which part to keep in view: left to right, then top to bottom.',
              defaultValue: '50% 50%',
            }),
          }),
          { label: 'Hero photos', itemLabel: (p) => p.fields.alt.value || 'Photo', validation: { length: { min: 1 } } },
        ),
        updates: fields.array(
          fields.object({
            text: fields.text({ label: 'Text', multiline: true }),
            date: fields.date({ label: 'Date' }),
          }),
          { label: 'Latest on LinkedIn', itemLabel: (p) => p.fields.text.value.slice(0, 60) || 'Update' },
        ),
      },
    }),
    settings: singleton({
      label: 'Contact details and links',
      path: 'content/settings',
      schema: {
        address: fields.text({ label: 'Address', multiline: true }),
        poBox: fields.text({ label: 'P.O. Box' }),
        email: fields.text({ label: 'Email' }),
        phone: fields.text({ label: 'Phone' }),
        linkedin: fields.url({ label: 'LinkedIn' }),
        facebook: fields.url({ label: 'Facebook' }),
        instagram: fields.url({ label: 'Instagram' }),
        youtube: fields.url({ label: 'YouTube' }),
      },
    }),
  },
});
