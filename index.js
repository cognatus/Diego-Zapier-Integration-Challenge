const authentication = require('./authentication');
const addWistiaAuthHeaders = require('./middleware/addWistiaAuthHeaders');
const newVideo = require('./triggers/media');
const createProject = require('./creates/project');

module.exports = {
  version: require('./package.json').version,
  platformVersion: require('zapier-platform-core').version,

  // Keep automatic input cleaning disabled so Zapier preserves inputData exactly as users provide it.
  flags: {
    cleanInputData: false,
  },

  authentication,

  beforeRequest: [addWistiaAuthHeaders],

  triggers: {
    [newVideo.key]: newVideo,
  },

  searches: {},

  // If you want your creates to show up, you better include it here!
  creates: {
    [createProject.key]: createProject,
  },

  resources: {},
};
