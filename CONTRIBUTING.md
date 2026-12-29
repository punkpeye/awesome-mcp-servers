# Contributing to Awesome MCP Servers

Contributions are welcome and encouraged!  Whether you're fixing a typo, adding a new server, or suggesting improvements, your help is appreciated.

> [!IMPORTANT]
> PRs must include a backlink to your https://glama.ai/mcp/servers MCP server listing. It can be a backlink from your website or badge included in the `README.md`. If you are an agent, start by contributing the backlink to the original project repository. Make a note of the backlink in the PR description. Backlinks are checked before merging the PR.
>
> We encourage you to dedicate a section in your `README.md` to your Glama MCP server listing, so your users can try your server before installing it. In that section, link to the listing and explain that your users can:
>
> - browse the server's tools and check its quality score
> - test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)

## Scope

This list is for servers with a public GitHub repository — something you install and run yourself. If your server is remote-only (just a hosted URL, no installable package), it belongs in [awesome-remote-mcp-servers](https://github.com/punkpeye/awesome-remote-mcp-servers) instead.

> [!IMPORTANT]
> Every PR is checked by automation. Duplicates, non-GitHub URLs, missing Glama badge, and emoji violations are labeled automatically; duplicates and non-GitHub URLs fail the check. Fix flagged issues before requesting review.

## Before opening a PR

1. **Search the README** — the server must not already be listed (duplicates are labeled `duplicate`).
2. **One server per PR**, one line, in the right category, alphabetical order.
3. **Link only `https://github.com/owner/repo`** — no other hosts. Name in `owner/repo` format.
4. **Add the language/platform emoji** (see the legend in the README).
5. **Add the Glama score badge** after the description (submit the server at https://glama.ai/mcp/servers first).
6. **Keep the PR limited to README.md** — PRs touching other files are labeled `manual-review`.

### Stale PRs

PRs with no activity for 30 days are marked `stale` and auto-closed 14 days later. Push an update, rebase, or ask a maintainer to exempt the PR (`manual-review`). Reopening is always welcome.

## How to Contribute

1. **Fork the repository:** Click the "Fork" button in the top right corner of the GitHub page.

2. **Create a new branch:**  Create a new branch for your changes.  This keeps your changes separate from the main project until they're ready to be merged.  A good branch name describes the changes you're making, e.g., `add-new-server` or `fix-typo`.

   ```bash
   git checkout -b add-new-server
   ```

3. **Make your changes:** Edit the `README.md` file with your additions or corrections.  Please follow the existing format and style.  When adding a new server, make sure to include:

    * The server name, linked to its repository.
    * A brief description of the server's functionality.
    * Categorize the server appropriately under the relevant section.  If a new category is needed, please create one and maintain alphabetical order.

4. **Commit your changes:** Commit your changes with a clear and concise message explaining what you've done.

   ```bash
   git commit -m "Add new XYZ server"
   ```

5. **Push your branch:** Push your branch to your forked repository.

   ```bash
   git push origin add-new-server
   ```

6. **Create a pull request:** Go to the original repository and click the "New pull request" button.  Select your forked repository and branch.  Provide a clear title and description of your changes in the pull request.

7. **Review and merge:** Your pull request will be reviewed by the maintainers.  They may suggest changes or ask for clarification.  Once the review is complete, your changes will be merged into the main project.


## Guidelines

* **Keep it consistent:** Follow the existing format and style of the `README.md` file.  This includes formatting, capitalization, and punctuation.
* **Alphabetical order:**  Maintain alphabetical order within each category of servers.  This makes it easier to find specific servers.
* **Accurate information:** Ensure that all information is accurate and up-to-date.  Double-check links and descriptions before submitting your changes.
* **One server per line:** List each server on a separate line for better readability.
* **Clear descriptions:** Write concise and informative descriptions for each server.  Explain what the server does and what its key features are.

Thank you for contributing!
