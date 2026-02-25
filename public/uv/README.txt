# UV Static Files

After running `npm install`, copy the Ultraviolet static files here:

```bash
cp node_modules/@titaniumnetwork-dev/ultraviolet/dist/* public/uv/
```

Or add this to your `package.json` scripts:

```json
"postinstall": "cp node_modules/@titaniumnetwork-dev/ultraviolet/dist/* public/uv/"
```

Files needed:
- uv.bundle.js
- uv.handler.js  
- uv.sw.js
