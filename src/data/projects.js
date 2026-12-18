export const PROJECTS = [
  {
    id: 1,
    slug: 'analogue',
    title: 'Analogue',
    year: '2024',
    category: 'Photography / 35mm',
    imageIds: Array.from({ length: 6 }, (_, i) => i + 1),
    coverId: 1,
    description:
      'A personal 35mm film series capturing fleeting moments, quiet textures, and raw everyday light through an unhurried analogue lens.',
    postUrl: 'https://www.instagram.com/',
  },
  {
    id: 2,
    slug: 'campaign-aditya-tantra',
    title: 'Campaign Aditya Tantra',
    year: '2024',
    category: 'Campaign / Creative Direction',
    imageIds: Array.from({ length: 24 }, (_, i) => i + 7),
    coverId: 7,
    description:
      'Visual campaign and creative direction for Aditya Tantra, blending stark studio framing with expressive portraiture and narrative motion.',
    postUrl: 'https://www.instagram.com/',
  },
  {
    id: 3,
    slug: 'dongker',
    title: 'Dongker',
    year: '2024',
    category: 'Live / Documentation',
    imageIds: Array.from({ length: 18 }, (_, i) => i + 31),
    coverId: 31,
    description:
      'On-stage and backstage visual documentation with Dongker—capturing the sweat, distortion, and raw energy of live performance.',
    postUrl: 'https://www.instagram.com/',
  },
];

export const TOTAL_IMAGES = 48;

export function getProjectById(id) {
  return PROJECTS.find((p) => p.id === id) || null;
}

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug) || null;
}

export function getGroupName(id) {
  return getProjectById(id)?.title || '';
}

export function getProjectImages(project) {
  return project.imageIds.map((id) => ({
    id,
    groupId: project.id,
    title: project.title,
    thumbSrc: `/textures/thumbs/img${id}.JPG`,
    fullSrc: `/textures/img${id}.JPG`,
    delay: ((id * 37) % 35) / 10,
  }));
}
