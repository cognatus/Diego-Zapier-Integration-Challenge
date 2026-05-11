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
  inputData: {},
  ...overrides,
});

describe('triggers.media', () => {
  afterEach(() => {
    nock.cleanAll();
  });

  it('returns only Wistia videos normalized for Zapier', async () => {
    nock(API_BASE_URL, {
      reqheaders: {
        authorization: `Bearer ${API_TOKEN}`,
        accept: 'application/json',
      },
    })
      .get('/v1/medias.json')
      .query({
        sort_by: 'created',
        sort_direction: '0',
        per_page: '25',
      })
      .reply(200, [
        {
          id: 101,
          hashed_id: 'abc123def4',
          type: 'Video',
          name: 'Product Demo Video',
          description: 'A sample Wistia video.',
          status: 'ready',
          duration: 120.5,
          created: '2026-05-11T12:00:00Z',
          updated: '2026-05-11T12:30:00Z',
          project: {
            hashed_id: 'project123',
            name: 'Marketing Videos',
          },
          thumbnail: {
            url: 'https://embed.wistia.com/deliveries/sample.jpg',
          },
        },
        {
          id: 102,
          hashed_id: 'image123',
          type: 'Image',
          name: 'Thumbnail',
        },
      ]);

    const results = await appTester(
      App.triggers.media.operation.perform,
      createBundle()
    );

    expect(results).toEqual([
      {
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
    ]);
  });
});
