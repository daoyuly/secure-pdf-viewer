import { encryptPDF as encryptPDF2, decryptPDF as decryptPDF2 } from './fetchEncryptedPDF';

export async function encryptPDF(file: File, keyHex: string): Promise<ArrayBuffer> {
  const iv = crypto.getRandomValues(new Uint8Array(16));
  const keyBuffer = new TextEncoder().encode(keyHex);

  const key = await crypto.subtle.importKey(
    'raw',
    keyBuffer,
    'AES-CBC',
    false,
    ['encrypt']
  );

  const fileBuffer = await file.arrayBuffer();

  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-CBC', iv },
    key,
    fileBuffer
  );

  const result = new Uint8Array(iv.length + encrypted.byteLength);
  result.set(iv, 0);
  result.set(new Uint8Array(encrypted), iv.length);

  return result.buffer;
}

export async function uploadEncryptedPDF(file: File, key: string) {
  const encryptedBuffer = await encryptPDF(file, key);
  const encryptedBlob = new Blob([encryptedBuffer], { type: 'application/octet-stream' });
  const formData = new FormData();
  formData.append('file', encryptedBlob, file.name + '.enc');

  await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });

  alert('加密上传成功');
}
