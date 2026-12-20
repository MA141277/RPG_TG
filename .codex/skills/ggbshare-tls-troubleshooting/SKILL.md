---
name: ggbshare-tls-troubleshooting
description: Use when a GGBShare image request reports Authentication failed, SSL/TLS handshake errors, or PowerShell says no usable security credentials.
---

# GGBShare TLS Troubleshooting

## Scope

Use this skill for requests sent to the GGBShare-compatible endpoint (`https://epone.ggb.today/v1`), especially through the local PowerShell image2 wrapper. The prior incident looked like an invalid API key but was actually a transport-layer failure.

## Root cause learned from the prior incident

The request failed before GGBShare could validate the bearer token. PowerShell reported:

```text
HttpRequestException: The SSL connection could not be established
AuthenticationException: Authentication failed
Win32Exception: 安全包中没有可用的凭证
```

Here, `Authentication failed` refers to the Windows TLS/SChannel handshake, not API authentication. The restricted execution environment could not establish the HTTPS session. Retrying with a different model or rotating a known-good key cannot fix a failure that occurs before an HTTP response is received.

## Required diagnosis

1. Preserve the exact endpoint and model requested by the user.
2. Do not conclude that the key is invalid from a PowerShell exception alone. First distinguish:
   - **TLS/transport failure:** no HTTP status or response body; inner exception mentions SSL, SChannel, handshake, or security credentials.
   - **API authentication failure:** an actual HTTP response (normally `401` or `403`) with a provider response body.
3. Test a lightweight authenticated endpoint, such as `GET /v1/models`, without printing the bearer token.
4. If the restricted environment reports the TLS/SChannel error, retry the same request in the approved unrestricted execution context. Do not alter the prompt, model, or key while diagnosing transport.
5. Only ask for a new key after an unrestricted request receives an actual `401`/`403` response.

## Correct retry behavior

- Pass the key explicitly to the wrapper's `-ApiKey` parameter when possible, rather than relying on a stale `.env.local` value.
- Keep the key in process memory only; never write it to the repository, logs, task files, or skill documentation.
- Use the user-selected GGBShare endpoint and model exactly. A successful TLS retry should submit the task, poll its task ID, and save the returned image.
- Preserve failed task diagnostics, but redact bearer tokens and full request bodies from user-facing output.
- If the first request already returned a task ID, poll that task instead of submitting duplicate jobs.

## PowerShell checks

Use a redacted, status-only probe:

```powershell
$headers = @{ Authorization = "Bearer $ApiKey" }
try {
  $r = Invoke-WebRequest -Uri "$Endpoint/models" -Headers $headers -Method Get
  "HTTP $([int]$r.StatusCode)"
} catch {
  $e = $_.Exception
  while ($e) {
    # Report only exception type/message; never print headers or the key.
    "{0}: {1}" -f $e.GetType().FullName, $e.Message
    $e = $e.InnerException
  }
}
```

Interpretation: an HTTP status means the TLS connection succeeded; an SSL/SChannel chain with no status means the provider never saw the request. In the latter case, retry outside the restricted network/TLS context or fix the local certificate/SChannel environment before changing credentials.

## Anti-patterns

- Do not call the error an API-key rejection when there is no HTTP response.
- Do not switch models repeatedly as a response to a TLS error.
- Do not echo or persist user-provided API keys.
- Do not submit duplicate image jobs while the first task is still queued.
