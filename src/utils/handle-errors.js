export const setServerErrors = (responseErrors, setError) => {
  for (const key of Object.keys(responseErrors)) {
    for (const msg of Object.values(responseErrors)) {
      const message = msg.message;
      if (msg.field == key) {
        setError(key, { message, type: 'manual' });
      }
    }
  }
};
