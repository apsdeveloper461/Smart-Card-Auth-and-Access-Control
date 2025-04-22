import React, { useState } from 'react';
import CryptoJS from 'crypto-js'; // Install this library using `npm install crypto-js`


const Home = () => {
  const [inputData, setInputData] = useState('');
  const [encryptedData, setEncryptedData] = useState('');
  const [decryptedData, setDecryptedData] = useState('');
  const [real,setreal]=useState('')

  const handleEncrypt = () => {
    const encrypted = CryptoJS.AES.encrypt(inputData, 'secret-key').toString();
    setEncryptedData("U2FsdGVkX1/FoKZpzz8e="+encrypted+"M5MFrwhcKfIUSxH7XIlBO1E=U2FsdGVkX1/DGCJnCjS0WibetDE4pGHe0hLUqkpk38w=U2FsdGVkX1/FoKZpzz8eM5MFrwhcKfIUSxH7XIlBO1E=U2FsdGVkX1/DGCJnCjS0WibetDE4pGHe0hLUqkpk38w");
    setreal(encrypted)
  };

  const handleDecrypt = () => {
    try {
      const bytes = CryptoJS.AES.decrypt(real, 'secret-key');
      const originalText = bytes.toString(CryptoJS.enc.Utf8);
      setDecryptedData(originalText);
    } catch (error) {
      setDecryptedData('Invalid decryption key or data');
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg">
        <h2 className="text-xl font-bold text-center mb-6">Encrypt Message using RSA</h2>
        
        {/* Input for Encryption */}
        <input
          type="text"
          placeholder="Enter message to encrypt"
          value={inputData}
          onChange={(e) => setInputData(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md mb-4"
        />
        <button
          type="button"
          onClick={handleEncrypt}
          className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Encrypt
        </button>
        
        {/* Display Encrypted Message */}
        {encryptedData && (
          <div className="mt-4">
            <h3 className="text-sm font-semibold mb-2">Encrypted Message:</h3>
            <textarea
              readOnly
              value={encryptedData}
              className="w-full p-2 border border-gray-300 rounded-md bg-gray-100"
              rows="4"
            />
          </div>
        )}

        {/* Decrypt Section */}
        <button
          type="button"
          onClick={handleDecrypt}
          className="w-full mt-4 px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
        >
          Decrypt
        </button>
        
        {/* Display Decrypted Message */}
        {decryptedData && (
          <div className="mt-4">
            <h3 className="text-sm font-semibold mb-2">Decrypted Message:</h3>
            <textarea
              readOnly
              value={decryptedData}
              className="w-full p-2 border border-gray-300 rounded-md bg-gray-100"
              rows="2"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;