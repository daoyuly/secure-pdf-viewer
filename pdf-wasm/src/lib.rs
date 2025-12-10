use wasm_bindgen::prelude::*;
use aes_gcm::{Aes256Gcm, Key, Nonce}; // 256-bit AES-GCM
use aes_gcm::aead::{Aead, KeyInit};
use getrandom::getrandom;
use js_sys;

#[wasm_bindgen]
pub fn encrypt_pdf(data: &[u8]) -> Result<JsValue, JsValue> {
    let mut key_bytes = [0u8; 32];
    getrandom(&mut key_bytes).map_err(|_e| JsValue::from_str("key gen failed"))?;
    let key = Key::<Aes256Gcm>::from_slice(&key_bytes);
    let cipher = Aes256Gcm::new(key);

    let mut nonce_bytes = [0u8; 12];
    getrandom(&mut nonce_bytes).map_err(|_e| JsValue::from_str("nonce gen failed"))?;
    let nonce = Nonce::from_slice(&nonce_bytes);

    let ciphertext = cipher.encrypt(nonce, data)
        .map_err(|_e| JsValue::from_str("encryption failed"))?;

    let mut output = Vec::new();
    output.extend_from_slice(&nonce_bytes);
    output.extend_from_slice(&ciphertext);

    let array = js_sys::Array::of2(
        &JsValue::from_str("data"), &js_sys::Uint8Array::from(&output[..])
    );
    let key_array = js_sys::Array::of2(
        &JsValue::from_str("key"), &js_sys::Uint8Array::from(&key_bytes[..])
    );
    let combined_array = array.concat(&key_array);
    
    Ok(js_sys::Object::from_entries(&combined_array)?.into())
}

#[wasm_bindgen]
pub fn decrypt_pdf(cipherdata: &[u8], keydata: &[u8]) -> Result<js_sys::Uint8Array, JsValue> {
    let key = Key::<Aes256Gcm>::from_slice(keydata);
    let cipher = Aes256Gcm::new(key);

    let nonce = Nonce::from_slice(&cipherdata[..12]);
    let ciphertext = &cipherdata[12..];

    let plaintext = cipher.decrypt(nonce, ciphertext)
        .map_err(|_e| JsValue::from_str("decryption failed"))?;

    Ok(js_sys::Uint8Array::from(&plaintext[..]))
}
