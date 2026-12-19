# GitHub CLI access for collaborators and agents

This guide explains GitHub CLI OAuth scopes and how to check or request them. It does not grant permissions. Each person or execution environment uses its own authenticated account and credential; a GitHub App, Actions `GITHUB_TOKEN`, or cloud agent may use different permissions. Scopes limit a credential and cannot grant rights the account does not have. Repository and organization access, policies, and SSO may also apply. See [GitHub's current scope reference](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps) for authoritative details.

## Check and configure

```sh
gh auth status
```

For project tracking, `read:project` lets the CLI read accessible GitHub Projects; `project` adds write access and includes read access. If you want to authorize project read and write access in one step:

```sh
gh auth refresh -h github.com -s project
```

To authorize read-only access instead, use `gh auth refresh -h github.com -s read:project`. Follow the browser/device authorization prompts and check again with `gh auth status`. The refresh requests additional scopes for the active account on that host; existing scopes are retained. If a different account is active, select the intended account first with `gh auth switch`. GitHub can normalize scopes and omit a narrower scope already included by a broader one. See the [CLI refresh manual](https://cli.github.com/manual/gh_auth_refresh).

The `project` scope applies to accessible user and organization projects, not just this repository. Having a scope does not by itself authorize an agent to act: follow the user's instructions and repository collaboration rules. Never put access tokens, device codes, or other credentials into the repository, issues, or chat.

## OAuth scope reference

These are the scopes listed in GitHub's OAuth documentation; broader scopes may include narrower ones. This is an index, not a recommendation to grant all of them.

| Scope | General access |
| --- | --- |
| No scope | Read public information. |
| `repo` | Broad read/write repository access, including private repositories and additional related capabilities. |
| `repo:status`, `repo_deployment`, `public_repo`, `repo:invite`, `security_events` | Narrower repository-related access: statuses, deployments, public repos, invitations, or code-scanning security events. |
| `read:project`, `project` | Read projects, or read and write projects, respectively. |
| `workflow` | Add and update GitHub Actions workflow files. |
| `gist` | Write access to gists. |
| `read:org`, `write:org`, `admin:org` | Increasing levels of organization, team, and membership access. |
| `read:repo_hook`, `write:repo_hook`, `admin:repo_hook`, `admin:org_hook` | Repository or organization webhook access; the scope and limitations depend on the specific permission. |
| `read:public_key`, `write:public_key`, `admin:public_key` | Read, add, or administer public keys. |
| `read:gpg_key`, `write:gpg_key`, `admin:gpg_key` | Read, add, or administer GPG keys. |
| `read:user`, `user:email`, `user:follow`, `user` | Profile, email, following, or broader profile access. |
| `notifications` | Read notifications and manage notification/subscription state. |
| `read:packages`, `write:packages`, `delete:packages` | Download, publish, or delete GitHub packages. |
| `codespace` | Create and manage Codespaces. |
| `read:audit_log` | Read audit-log data where permitted. |
| `delete_repo` | Delete repositories the account can administer. |
| `offline_access` | Request an expiring access token and refresh token in supported OAuth flows. |

`repo`, `project`, key administration, organization administration, and deletion scopes can affect resources beyond this repository. Choose the scope appropriate to the intended work and review GitHub's authorization screen. Other authentication types can expose different permissions, and GitHub's documentation can change.
