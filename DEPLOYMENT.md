# Install in your existing GitHub profile repository

1. Extract the ZIP. Copy the contents of the portfolio directory into the root of your J-Architect-SUNIL/J-Architect-SUNIL repository, replacing index.html and README.md. Preserve unrelated files such as your profile picture.
2. The old section SVG files are no longer referenced. You can remove them from the repository if nothing else uses them.
3. Commit and push to the branch configured for GitHub Pages.
4. In repository Settings > Pages, configure Deploy from a branch and select main / (root) if that is your intended deployment branch.
5. Once deployment finishes, open https://j-architect-sunil.github.io/J-Architect-SUNIL/.

For local development, open index.html in a browser, or run python -m http.server 8000 from this directory and open http://localhost:8000/.

The GitHub profile README is separate. GitHub sanitizes custom CSS and JavaScript in READMEs, so it links to the interactive GitHub Pages site instead of rendering the same application inside github.com.

HTML renders all content, CSS handles the responsive layout and waves, and JavaScript powers project filters. Technology logos are the only externally hosted images; text labels remain available if the logo service fails.
