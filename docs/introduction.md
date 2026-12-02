---
sidebar_label: 'Introduction'
description: 'How to get an API key for the Filmmakers API, and which changes to the API are considered backwards compatible.'
slug: /
---

# Introduction

Filmmakers provides a RESTful JSON API with OAuth and token-based authentication.

How you get an API key depends on what you want to use the API for:

* **Actors on Premium+** create the API key for their own profile themselves, in their [account settings](https://www.filmmakers.eu/users/edit) under "API access". Such a key gives read access to the actor's own data.
* **For all other use cases**, you can request an API key through [our support page](https://www.filmmakers.eu/contact/new). The permission scope of the API key varies depending on the use case, so when contacting us, be sure to specify the desired use case (e.g., if you plan on using Filmmakers data for a website).

See [Authentication](/authentication#getting-an-api-key) for details. If you let an AI agent work with the API, point it to [Using the API with AI Agents](/ai).

## API Updates and Backwards Compatibility

While we do not plan to introduce any major breaking changes, we will add new features and endpoints over time. Below is a list of changes that we consider backwards compatible:

* Adding new fields or links to responses
* Adding new resources or endpoints
* Adding new (optional) query parameters
* Changing the default page length for paginated resources
* Modifying the attributes of individual fields (including adding, removing, or modifying values). Updated lists can be retrieved via the attributes endpoint (see dedicated section)
* Updating translations for individual attributes or skill levels

Please bear this in mind when programming against our API, and try to ensure that these non-breaking changes do not break your code.

If we do introduce a breaking change, we will create new endpoints with a new version prefix in the URI.
