
export const setServerErrors = (responseErrors, setError) => {

  for (const key of Object.keys(responseErrors)) {
      
      // const message = msg;
      setError(key, { message : responseErrors[key], type: 'required' });
      // if (msg.field == key) {

      // }
  }
};

// const { verify } = require('jose');
// const { parseJwk } = require('jose/jwk/parse');

// const decodeToken = async (token, secretKey) => {
//   try {
//     const key = await parseJwk(secretKey, 'PS256');
//     const { payload } = await verify(token, key);
//     const decodedToken = JSON.parse(Buffer.from(payload, 'base64').toString('utf-8'));
//     return decodedToken;
//   } catch (error) {
//     console.error('Token decoding error:', error);
//     return null;
//   }
// };

// module.exports = { decodeToken };