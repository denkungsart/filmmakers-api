---
sidebar_label: 'Authentication'
description: 'How to get an API key and how to authorize requests with it, token-based or with OAuth.'
---

# Authentication

## Getting an API Key

### Actors on Premium+

Actors on the Premium+ plan create the API key for their own profile themselves, in their [Filmmakers account settings](https://www.filmmakers.eu/users/edit) under "API access".

* The key is shown exactly once, right after it has been generated. Copy it and store it in a safe place.
* You can generate a new key in the account settings at any time. The previous key stops working as soon as you do.
* The key is read-only and limited to your own data: your [actor profile](/actor-profiles), its [showreels](/showreels) and [blog](/blog-posts), and the [talent agencies](/talent-agencies) representing you. The endpoint to list actor profiles returns only your own profile. Casting calls and messages are not available, and requests that would change data are answered with `403 Forbidden`.
* API access is part of Premium+. Once the profile is no longer on Premium+, the API answers with `403 Forbidden` and the message "API access is not included in your current plan."
* A key that has not been used for 12 months expires.

:::caution
Treat your API key like a password, and never publish it, e.g., in client-side code or in a public repository. If someone else may have got hold of it, generate a new one.
:::

### Other Use Cases

For all other use cases, API keys are issued by our support. You can request one through [our support page](https://www.filmmakers.eu/contact/new). The permission scope of the API key varies depending on the use case, so be sure to specify the desired use case when contacting us.

If you let an AI agent work with the API, see [Using the API with AI Agents](/ai).

## Token-Based

Once you have been issued an API key, you can use the following code to authorize requests:

```shell
curl "api_endpoint_here" \
  -H "Authorization: Token token=API_KEY"
```

Filmmakers expects the API key to be included in all API requests to the server in a header that looks like the following:

`Authorization: Token token=API_KEY`

:::note
You must replace `API_KEY` with your personal API key.
:::

## OAuth

:::caution
OAuth support is not yet generally available. If you are interested in using it, please contact our support.
:::

The Filmmakers API supports the OAuth flow with refresh tokens.

### Setting Up OAuth Access

Once you have been issued an API key with OAuth Authorization enabled, you can use the following configuration from your client code:

[Filmmakers OpenID Configuration](https://www.filmmakers.eu/.well-known/openid-configuration)

See the example below on how to fetch the OAuth Access Token with curl.

```shell
export CLIENT_ID="your-client-id-goes-here"
export CLIENT_SECRET="your-client-secret-goes-here"
curl -s -X POST "https://www.filmmakers.eu/oauth/token" \
           -H "Content-Type: application/x-www-form-urlencoded" \
           --data-urlencode "grant_type=client_credentials" \
           --data-urlencode "client_id=$CLIENT_ID" \
           --data-urlencode "client_secret=$CLIENT_SECRET" \
           --data-urlencode "scope=public"
```

```json
{"access_token":"Uvm37RVcZano399REpMXh837fDT-jtSc0lTvmEexpKI","token_type":"Bearer","expires_in":7200,"scope":"public","created_at":1730119409}
```

:::note
You must replace `CLIENT_ID` and `CLIENT_SECRET` with your credentials.
:::

### Using OAuth Access Tokens

Filmmakers expects the OAuth Access Token to be included in all API requests to the server in a header that looks like the following:

`Authorization: Bearer ACCESS_TOKEN`

OAuth access tokens expire after a set period (currently 120 minutes, though this may change in the future) and must be refreshed. Your client software is responsible for automating the OAuth flow. You can always retrieve the expiry time of an access token from the introspection endpoint listed in the [Filmmakers OpenID Configuration](https://www.filmmakers.eu/.well-known/openid-configuration).

```shell
curl -I https://www.filmmakers.eu/api/v1/actor_profiles -H "Authorization: Bearer $ACCESS_TOKEN" -H "Accept: application/json"
```

```text
HTTP/1.1 200 OK
```

:::note
You must replace `ACCESS_TOKEN` with a non-expired OAuth Access Token.
:::

### Introspecting Tokens

Token information can be retrieved from the `introspection_endpoint` (see [Filmmakers OpenID Configuration](https://www.filmmakers.eu/.well-known/openid-configuration)).

```shell
curl -X POST https://www.filmmakers.eu/oauth/introspect \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "token=ACCESS_TOKEN" \
  -u "CLIENT_ID:CLIENT_SECRET"
```

:::note
You must replace `CLIENT_ID` and `CLIENT_SECRET` with your credentials and `ACCESS_TOKEN` with your OAuth Access Token.
:::
