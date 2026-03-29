# Image to Pixels API for Roblox

This API converts an image URL into a string of RGB values compatible with the `test_probe.txt` script.

## Deployment to Vercel

1.  **Install Vercel CLI** (if not already installed):
    ```bash
    npm i -g vercel
    ```

2.  **Deploy**:
    Run this command in the project root:
    ```bash
    vercel
    ```

3.  **Update Script**:
    Once deployed, copy your deployment URL and replace `https://YOUR_VERCEL_PROJECT.vercel.app/api/draw` in [test_probe.txt](file:///c:/Users/kadem/Documents/trae_projects/otootji/test_probe.txt) with your actual URL.

## API Usage

-   **Endpoint**: `/api/draw`
-   **Query Params**:
    -   `url`: (required) The image URL.
    -   `w`: (optional, default: 100) Target width.
    -   `h`: (optional, default: 100) Target height.

**Example**:
`https://your-app.vercel.app/api/draw?url=https://example.com/image.png&w=50&h=50`
