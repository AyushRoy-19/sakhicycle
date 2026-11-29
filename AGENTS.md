# AGENTS.md

Project instructions for anyone (human or agent) working in this repository.

## Commit messages

Commit messages in this repository must carry **no AI attribution**. Specifically:

- Do **not** add `Co-Authored-By:` trailers that name an AI tool, agent, or bot account.
- Do **not** add a "Generated with ..." line, an attribution footer, or a tool signature of
  any kind.
- Do **not** credit a third-party account as a contributor through commit metadata. The
  commit author must be the repository owner.

Write the message about what changed and why, and end it at its own last line — no footer
after it.

Example of a correct message:

    Add privacy and terms pages for OAuth verification

    The consent-screen review needs reachable legal pages, so add both as public
    routes and link them from the landing footer.

Example of a message that must not be created:

    Add privacy and terms pages for OAuth verification

    🤖 Generated with SomeTool
    Co-Authored-By: SomeTool <bot@example.com>
