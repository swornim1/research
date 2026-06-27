# Relay clickable MVP

A zero-dependency prototype for walking through the human-judgment marketplace before committing to the production architecture.

## Run it

From this directory (no Python or Node required):

```powershell
.\serve.ps1
```

Then open `http://localhost:4173`.

## Demo flow

1. Click **Create a request**.
2. Edit the question and choices, select the panel, and launch it.
3. On live results, click **Answer as a reviewer** (or use the Buyer/Reviewer switch).
4. Choose an answer and submit it.
5. Return to buyer results to see the response included in the distribution.

The prototype stores its state in browser local storage. Use **Reset demo** in the sidebar to return to the initial state.
