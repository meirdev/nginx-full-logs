# NGINX Full Logs

Example of how to log the **full** HTTP request and response: headers _and_ bodies
from NGINX using [NGINX NJS](https://nginx.org/en/docs/njs/).

---

Run the example with:

```bash
docker compose up
```

Then send a request to `http://localhost:8080`:

```bash
curl -X POST http://localhost:8080 -d "Hello" -H "Content-Type: text/plain"
```

And check the docker logs to see the full request and response logged in JSON format:

```bash
docker compose logs nginx
```
