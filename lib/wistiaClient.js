const { WISTIA_API_BASE_URL } = require('./constants');

const getAccount = async (zapier) => {
  const response = await zapier.request({
    url: `${WISTIA_API_BASE_URL}/account.json`,
  });

  response.throwForStatus();

  return response.data;
};

const listRecentMedia = async (zapier) => {
  const response = await zapier.request({
    url: `${WISTIA_API_BASE_URL}/medias.json`,
    params: {
      sort_by: 'created',
      sort_direction: '0',
      per_page: 25,
    },
  });

  response.throwForStatus();

  return Array.isArray(response.data) ? response.data : [];
};

const createProject = async (zapier, inputData) => {
  const form = {
    name: inputData.name,
  };

  if (inputData.description) {
    form.description = inputData.description;
  }

  const response = await zapier.request({
    method: 'POST',
    url: `${WISTIA_API_BASE_URL}/projects.json`,
    form,
  });

  response.throwForStatus();

  return response.data;
};

module.exports = {
  getAccount,
  listRecentMedia,
  createProject,
};
