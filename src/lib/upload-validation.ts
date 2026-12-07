const ALLOWED_QUOTE_EXTS = new Set(['stl', 'obj', '3mf', 'step', 'stp', 'jpg', 'jpeg', 'png', 'webp']);
const ALLOWED_IMAGE_EXTS = new Set(['jpg', 'jpeg', 'png', 'webp']);
const MAX_QUOTE_FILE_BYTES = 50 * 1024 * 1024; // 50 MB
const MAX_IMAGE_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

export function validateUploadFile(params: {
  fileName: string;
  sizeBytes: number;
  kind: 'quote' | 'product_image';
}): { ok: true; ext: string } | { ok: false; error: string } {
  const ext = params.fileName.split('.').pop()?.toLowerCase() ?? '';
  if (!ext) return { ok: false, error: 'Missing file extension.' };

  if (params.kind === 'quote') {
    if (!ALLOWED_QUOTE_EXTS.has(ext)) {
      return { ok: false, error: `Unsupported file type .${ext}. Allowed: STL, OBJ, 3MF, STEP, JPG, PNG, WEBP.` };
    }
    if (params.sizeBytes <= 0 || params.sizeBytes > MAX_QUOTE_FILE_BYTES) {
      return { ok: false, error: 'File size must be between 1 byte and 50 MB.' };
    }
    return { ok: true, ext };
  }

  if (!ALLOWED_IMAGE_EXTS.has(ext)) {
    return { ok: false, error: `Unsupported image type .${ext}. Allowed: JPG, PNG, WEBP.` };
  }
  if (params.sizeBytes <= 0 || params.sizeBytes > MAX_IMAGE_FILE_BYTES) {
    return { ok: false, error: 'Image size must be between 1 byte and 10 MB.' };
  }
  return { ok: true, ext };
}
