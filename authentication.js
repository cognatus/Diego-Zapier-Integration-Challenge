const wistiaClient = require('./lib/wistiaClient');
const { normalizeAccount } = require('./lib/normalizers');

const testAuthentication = async (zapier) => {
  const account = await wistiaClient.getAccount(zapier);

  // Return non-sensitive account metadata so zapier can label the connection
  return normalizeAccount(account);
};

module.exports = {
  type: 'custom',
  fields: [
    {
      key: 'apiToken',
      label: 'Wistia API Token',
      type: 'password',
      required: true,
      helpText:
        'Create or copy your token from the [Wistia API settings](https://account.wistia.com/). Zapier uses it as a Bearer token and never needs your Wistia password.',
    },
  ],
  test: testAuthentication,
  connectionLabel: '{{account_name}}',
};
