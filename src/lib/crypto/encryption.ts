const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function toBase64(bytes: Uint8Array) {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(bytes).toString('base64');
  }

  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

function fromBase64(base64: string) {
  if (typeof Buffer !== 'undefined') {
    return new Uint8Array(Buffer.from(base64, 'base64'));
  }

  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

type EncryptedPayloadV1 = {
  v: 1;
  alg: 'AES-GCM';
  salt: string;
  iv: string;
  data: string;
};

async function deriveKey(passphrase: string, salt: Uint8Array) {
  const material = await crypto.subtle.importKey(
    'raw',
    textEncoder.encode(passphrase),
    'PBKDF2',
    false,
    ['deriveKey'],
  );

  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations: 150_000,
      hash: 'SHA-256',
    },
    material,
    {
      name: 'AES-GCM',
      length: 256,
    },
    false,
    ['encrypt', 'decrypt'],
  );
}

function canEncrypt() {
  return !!globalThis.crypto?.subtle;
}

export async function encryptString(plainText: string, passphrase: string): Promise<string> {
  if (!canEncrypt()) return plainText;

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(passphrase, salt);

  const encrypted = await crypto.subtle.encrypt(
    {
      name: 'AES-GCM',
      iv,
    },
    key,
    textEncoder.encode(plainText),
  );

  const payload: EncryptedPayloadV1 = {
    v: 1,
    alg: 'AES-GCM',
    salt: toBase64(salt),
    iv: toBase64(iv),
    data: toBase64(new Uint8Array(encrypted)),
  };

  return JSON.stringify(payload);
}

export async function decryptString(cipherText: string, passphrase: string): Promise<string> {
  if (!canEncrypt()) return cipherText;

  let payload: EncryptedPayloadV1;
  try {
    payload = JSON.parse(cipherText) as EncryptedPayloadV1;
  } catch {
    return cipherText;
  }

  if (!payload || payload.v !== 1 || payload.alg !== 'AES-GCM') return cipherText;

  try {
    const salt = fromBase64(payload.salt);
    const iv = fromBase64(payload.iv);
    const data = fromBase64(payload.data);

    const key = await deriveKey(passphrase, salt);

    const decrypted = await crypto.subtle.decrypt(
      {
        name: 'AES-GCM',
        iv,
      },
      key,
      data,
    );

    return textDecoder.decode(decrypted);
  } catch {
    return cipherText;
  }
}
