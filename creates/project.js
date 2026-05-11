const wistiaClient = require('../lib/wistiaClient');
const { normalizeProject } = require('../lib/normalizers');

const perform = async (zapier, bundle) => {
  const project = await wistiaClient.createProject(zapier, bundle.inputData);

  return normalizeProject(project);
};

module.exports = {
  key: 'project',
  noun: 'Project',

  display: {
    label: 'Create Project',
    description: 'Creates a new project in Wistia.',
  },

  operation: {
    perform,

    inputFields: [
      {
        key: 'name',
        label: 'Project Name',
        type: 'string',
        required: true,
        helpText: 'The name of the Wistia project to create.',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'string',
        required: false,
        helpText: 'Optional description for the Wistia project.',
      },
    ],

    sample: {
      id: 'abc123def4',
      project_id: 123456,
      hashed_id: 'abc123def4',
      name: 'Marketing Videos',
      description: 'Videos used by the marketing team.',
      media_count: 0,
      created: '2026-05-11T12:00:00Z',
      updated: '2026-05-11T12:00:00Z',
      public: false,
    },

    outputFields: [
      { key: 'id', label: 'ID', type: 'string' },
      { key: 'project_id', label: 'Project Numeric ID', type: 'integer' },
      { key: 'hashed_id', label: 'Project Hashed ID', type: 'string' },
      { key: 'name', label: 'Name', type: 'string' },
      { key: 'description', label: 'Description', type: 'string' },
      { key: 'media_count', label: 'Media Count', type: 'integer' },
      { key: 'created', label: 'Created At', type: 'datetime' },
      { key: 'updated', label: 'Updated At', type: 'datetime' },
      { key: 'public', label: 'Public', type: 'boolean' },
    ],
  },
};
