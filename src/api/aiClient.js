// AI client — drop-in replacement for base44.integrations.Core.InvokeLLM
//
// Calls a serverless function at /api/llm which talks to the Anthropic API.
// We never call Anthropic directly from the browser, because that would
// expose the API key. The serverless function holds the key as a secret.
//
// Call signature mirrors base44's InvokeLLM so the page components don't
// need to change much.

/**
 * Invoke an LLM with structured JSON output.
 * @param {object} opts
 * @param {string} opts.prompt - The user prompt
 * @param {object} [opts.response_json_schema] - JSON schema for the response
 * @param {string[]} [opts.file_urls] - Array of file URLs (image URLs) for vision
 * @param {string} [opts.image_base64] - Single base64 image (data URL or raw base64)
 * @param {string} [opts.image_media_type] - e.g. "image/jpeg"
 * @returns {Promise<object>} Parsed JSON response matching the schema
 */
export async function invokeLLM(opts) {
  const response = await fetch('/api/llm', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(opts),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`LLM call failed (${response.status}): ${errorText}`);
  }

  return response.json();
}

/**
 * Convert a File object to a base64 data URL.
 * Used to send images to the vision API without needing file storage.
 */
export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      // dataUrl looks like "data:image/jpeg;base64,/9j/4AAQ..."
      const [meta, base64] = dataUrl.split(',');
      const mediaType = meta.match(/data:(.*?);base64/)[1];
      resolve({ base64, mediaType, dataUrl });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
