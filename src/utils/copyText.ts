export interface CopyResult {
  ok: boolean;
  method: 'clipboard' | 'fallback' | 'failed';
}

export async function copyWithFallback(text: string): Promise<CopyResult> {
  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function'
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return { ok: true, method: 'clipboard' };
    } catch {
      // Lanjut ke fallback textarea jika Clipboard API ditolak.
    }
  }

  if (typeof document === 'undefined' || !document.body) {
    return { ok: false, method: 'failed' };
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  textarea.style.opacity = '0';

  document.body.appendChild(textarea);
  try {
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const copied = typeof document.execCommand === 'function' && document.execCommand('copy');
    return copied ? { ok: true, method: 'fallback' } : { ok: false, method: 'failed' };
  } catch {
    return { ok: false, method: 'failed' };
  } finally {
    document.body.removeChild(textarea);
  }
}
