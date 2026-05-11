# Diego Zapier Integration Challenge

This project is a Zapier Platform CLI integration for Wistia.

The integration supports a workflow around Wistia video management:

1. Triggering a Zap when a new video is available in Wistia.
2. Creating a new Wistia project from a Zap action.

Created by Diego J Martinez - diegojmartinezzm@gmail.com

## Project Structure

```txt
index.js
authentication.js
middleware/add-wistia-auth-headers.js
lib/constants.js
lib/wistia-client.js
lib/normalizers.js
triggers/media.js
creates/project.js
test/
```

## Running the Project

Use Node.js 22 or newer.

Install dependencies:

```bash
npm install
```

Run the test suite:

```bash
zapier-platform test
```

Test authentication locally:

```bash
zapier-platform invoke auth start
zapier-platform invoke auth test
```

Test the trigger:

```bash
zapier-platform invoke trigger media
```

Test the action:

```bash
zapier-platform invoke create project --inputData '{"name":"Zapier Test Project","description":"Created from Zapier CLI"}'
```

Validate the integration:

```bash
zapier-platform validate
```

## API Integrated

This integration uses the Wistia Data API.

Wistia is a video hosting and marketing platform that helps teams upload, manage, organize, embed, and analyze video content.

For this challenge, the integration focuses on two common automation use cases:

- Detecting newly uploaded videos.
- Creating projects to organize video content.

The integration authenticates with Wistia using an API token sent as a Bearer token in the `Authorization` header.

## Supported Zapier Features

### Trigger: New Video

The `New Video` trigger retrieves recent media records from Wistia and returns records where the media type is `Video`.

### Action: Create Project

The `Create Project` action creates a new project in Wistia.

## Authentication

The app uses custom authentication with a Wistia API token.

When connecting the app in Zapier, the user provides their Wistia API token. The integration validates the token by making a test request to Wistia.

The token is not stored in the repository and should never be committed to source control.

If a Wistia API token is not available, follow Wistia's instructions for creating and managing API tokens:

https://docs.wistia.com/docs/making-api-requests

Wistia notes that the API tokens page is only available to the Account Owner. Tokens should be created from the API tab in Account Settings and must be kept secret. They should not be committed to GitHub or included in client-side code.

## Tradeoffs

- The integration intentionally uses a small feature set: one trigger and one action. This keeps the project aligned with the suggested timebox while still demonstrating the core skills required for the challenge: authentication, API calls, trigger implementation, action implementation, validation, and Zapier editor testing.
- The `New Video` trigger is implemented as a polling trigger. A webhook-based trigger was not implemented because polling is simpler, easier to validate in a short technical challenge, and sufficient for demonstrating Zapier CLI functionality.
- The action creates Wistia projects only. Uploading videos was not included because upload flows add extra complexity around file handling or public media URLs. For this challenge, creating projects is a clearer and more reliable action to test end-to-end.
- The integration uses Wistia API v1 endpoints because they provide straightforward access to media and project resources. Wistia's newer API terminology refers to folders, but the v1 project endpoints remain a practical fit for this challenge.

## Assumptions

- The user has a valid Wistia account.
- The user has a Wistia API token with permission to read account/media data and create projects.
- The Wistia account used for testing has at least one uploaded video, so the `New Video` trigger can return real data.

## AI Usage

I used AI tools as a development assistant during this project.

AI was used to speed up specific parts of the process, including:

- Getting suggestions for a cleaner project structure.
- Reviewing Zapier validation warnings and possible fixes.
- Drafting and refining this README.

Example prompts used:

```txt
Review this zapier challenge project structure and suggest improvements for maintainability.
```

```txt
Help me understand and fix zapier validation warnings around output field types.
```

```txt
Draft a README section explaining tradeoffs, assumptions, and AI usage for this project.
```

AI suggestions were reviewed and adjusted before being included in the final implementation.

## Validation Notes

- The integration passes validation with no failed checks. The remaining items are publishing-readiness warnings.
- The remaining validation warnings are related to Zapier publishing readiness, such as App Directory metadata, logo requirements, homepage domain matching, and the number of users with live Zaps. Since this project is intended as a private technical challenge integration and not a public App Directory submission, those warnings were not treated as blockers.
- The integration was tested with a connected Wistia account through the Zapier CLI and the Zapier workflow editor.