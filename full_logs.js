function captureResponseBody(r, data, flags) {
  if (data.length > 0) {
    if (!r.flogResponseBodyChunks) {
      r.flogResponseBodyChunks = [];
    }
    r.flogResponseBodyChunks.push(data);
  }

  r.sendBuffer(data, flags);
}

function getRequestHeaders(r) {
  return JSON.stringify(r.headersIn);
}

function getRequestBody(r) {
  return r.variables.request_body || "";
}

function getResponseHeaders(r) {
  return JSON.stringify(r.headersOut);
}

function getResponseBody(r) {
  return (r.flogResponseBodyChunks || []).join("");
}

export default {
  captureResponseBody,
  getRequestHeaders,
  getRequestBody,
  getResponseHeaders,
  getResponseBody,
};
