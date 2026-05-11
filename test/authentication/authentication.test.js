const nock = require('nock');
const zapier = require('zapier-platform-core');

const App = require('../../index');
const appTester = zapier.createAppTester(App);

const API_BASE_URL = 'https://api.wistia.com';
const API_TOKEN = 'test-token';

describe('authentication', () => {
  afterEach(() => {
    nock.cleanAll();
  });

  it('validates the Wistia token and returns a safe connection label value', async () => {
    nock(API_BASE_URL, {
      reqheaders: {
        authorization: `Bearer ${API_TOKEN}`,
        accept: 'application/json',
      },
    })
      .get('/v1/account.json')
      .reply(200, {
        id: 98765,
        name: 'Acme Marketing',
      });

    const result = await appTester(App.authentication.test, {
      authData: {
        apiToken: API_TOKEN,
      },
    });

    expect(result).toEqual({
      account_id: '98765',
      account_name: 'Acme Marketing',
    });
  });
});
