export const storeInLocalestorage = (key, data) => {
  const currentData = localStorage.getItem(key);
  if (currentData === data) return;
  localStorage.setItem(key, JSON.stringify(data));
};
export const getFromLocalestorage = (key) => {
  return JSON.parse(localStorage.getItem(key)) || null;
};
