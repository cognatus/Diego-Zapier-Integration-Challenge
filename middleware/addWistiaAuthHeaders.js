const addWistiaAuthHeaders = (request, zapier, bundle) => {
  request.headers = request.headers || {};
  request.headers.Accept = 'application/json';

  if (bundle.authData && bundle.authData.apiToken) {
    request.headers.Authorization = `Bearer ${bundle.authData.apiToken}`;
  }

  return request;
};

module.exports = addWistiaAuthHeaders;
