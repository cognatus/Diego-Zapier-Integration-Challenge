const nock = require('nock');
const zapier = require('zapier-platform-core');

const App = require('../../index');
const appTester = zapier.createAppTester(App);

const API_BASE_URL = 'https://api.wistia.com';
const API_TOKEN = 'test-token';

const createBundle = (overrides = {}) => ({
  authData: {
    apiToken: API_TOKEN,
  },
  inputData: {
    name: 'Zapier Test Project',
    description: 'Created from a Zapier CLI test.',
  },
  ...overrides,
});

describe('creates.project', () => {
  afterEach(() => {
    nock.cleanAll();
  });

  it('creates a Wistia project and returns normalized output', async () => {
    nock(API_BASE_URL, {
      reqheaders: {
        authorization: `Bearer ${API_TOKEN}`,
        accept: 'application/json',
      },
    })
      .post('/v1/projects.json')
      .reply(200, {
        id: 123456,
        hashedId: 'abc123def4',
        name: 'Zapier Test Project',
        description: 'Created from a Zapier CLI test.',
        mediaCount: 0,
        created: '2026-05-11T12:00:00Z',
        updated: '2026-05-11T12:00:00Z',
        public: false,
      });

    const result = await appTester(
      App.creates.project.operation.perform,
      createBundle()
    );

    expect(result).toEqual({
      id: 'abc123def4',
      project_id: 123456,
      hashed_id: 'abc123def4',
      name: 'Zapier Test Project',
      description: 'Created from a Zapier CLI test.',
      media_count: 0,
      created: '2026-05-11T12:00:00Z',
      updated: '2026-05-11T12:00:00Z',
      public: false,
    });
  });
});
