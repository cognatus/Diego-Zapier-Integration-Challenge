const wistiaClient = require('../lib/wistiaClient');
const { normalizeVideo } = require('../lib/normalizers');

const perform = async (zapier) => {
  const mediaItems = await wistiaClient.listRecentMedia(zapier);

  // Wistia media can include videos and other media types. This trigger is intentionally video-only.
  return mediaItems
    .filter((media) => media.type === 'Video')
    .map(normalizeVideo);
};

module.exports = {
  key: 'media',
  noun: 'Video',

  display: {
    label: 'New Video',
    description: 'Triggers when a new video is uploaded to Wistia.',
  },

  operation: {
    perform,

    sample: {
      id: 'abc123def4',
      hashed_id: 'abc123def4',
      name: 'Product Demo Video',
      description: 'A sample Wistia video.',
      status: 'ready',
      duration: 120.5,
      created: '2026-05-11T12:00:00Z',
      updated: '2026-05-11T12:30:00Z',
      project_id: 'project123',
      project_name: 'Marketing Videos',
      thumbnail_url: 'https://embed.wistia.com/deliveries/sample.jpg',
      wistia_url: 'https://home.wistia.com/medias/abc123def4',
    },

    outputFields: [
      { key: 'id', label: 'ID', type: 'string', primary: true },
      { key: 'hashed_id', label: 'Hashed ID', type: 'string' },
      { key: 'name', label: 'Name', type: 'string' },
      { key: 'description', label: 'Description', type: 'string' },
      { key: 'status', label: 'Status', type: 'string' },
      { key: 'duration', label: 'Duration', type: 'number' },
      { key: 'created', label: 'Created At', type: 'datetime' },
      { key: 'updated', label: 'Updated At', type: 'datetime' },
      { key: 'project_id', label: 'Project ID', type: 'string' },
      { key: 'project_name', label: 'Project Name', type: 'string' },
      { key: 'thumbnail_url', label: 'Thumbnail URL', type: 'string' },
      { key: 'wistia_url', label: 'Wistia URL', type: 'string' },
    ],
  },
};
