import React from 'react';
import { uploadEncryptedPDF } from '../utils/encryptAndUpload';

export default function UploadEncryptedPDF() {
  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const key = '1234567890abcdef'; // 示例密钥，实际请从后端获取
      await uploadEncryptedPDF(file, key);
    }
  };

  return (
    <div>
      <h2>上传并加密 PDF 文件</h2>
      <input type="file" accept="application/pdf" onChange={handleChange} />
    </div>
  );
}
