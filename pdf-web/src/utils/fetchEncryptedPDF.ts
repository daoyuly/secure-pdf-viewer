import init, { encrypt_pdf, decrypt_pdf } from '../wasm/pdf_wasm.js';

await init();

export async function encryptPDF(file: File, key: string): Promise<Uint8Array> {
  const buffer = await file.arrayBuffer();
  const encrypted = encrypt_pdf(new Uint8Array(buffer));
  return new Uint8Array(encrypted);
}

export async function decryptPDF(encrypted: Uint8Array, key: string): Promise<Uint8Array> {
  const keyBuffer = new TextEncoder().encode(key);
  const decrypted = decrypt_pdf(encrypted, keyBuffer);
  return new Uint8Array(decrypted);
}

export async function fetchEncryptedPDF(url: string): Promise<Uint8Array> {
  const res = await fetch(url);
  const buffer = await res.arrayBuffer();
  return new Uint8Array(buffer);
}

export async function getDecryptionKey(): Promise<Uint8Array> {
  return new TextEncoder().encode("1234567890abcdef"); // mock key
}
