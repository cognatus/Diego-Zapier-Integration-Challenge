const { WISTIA_APP_BASE_URL } = require('./constants');

const toStringId = (value) => (value === undefined || value === null ? undefined : String(value));

const normalizeAccount = (account = {}) => {
  const accountName = account.name || account.account_name || account.accountName;

  return {
    account_id: toStringId(account.id || account.account_id || account.accountId),
    account_name: accountName || 'Wistia Account',
  };
};

const normalizeVideo = (media = {}) => {
  const hashedId = media.hashed_id || media.hashedId;
  const project = media.project || {};

  return {
    id: toStringId(hashedId || media.id),
    hashed_id: toStringId(hashedId),
    name: media.name,
    description: media.description,
    status: media.status,
    duration: media.duration,
    created: media.created,
    updated: media.updated,
    project_id: toStringId(project.hashed_id || project.hashedId || project.id),
    project_name: project.name,
    thumbnail_url: media.thumbnail && media.thumbnail.url,
    wistia_url: hashedId ? `${WISTIA_APP_BASE_URL}/medias/${hashedId}` : undefined,
  };
};

const normalizeProject = (project = {}) => {
  const hashedId = project.hashedId || project.hashed_id;

  return {
    id: toStringId(hashedId || project.id),
    project_id: project.id,
    hashed_id: toStringId(hashedId),
    name: project.name,
    description: project.description,
    media_count: project.mediaCount,
    created: project.created,
    updated: project.updated,
    public: project.public,
  };
};

module.exports = {
  normalizeAccount,
  normalizeVideo,
  normalizeProject,
};
