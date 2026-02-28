const KEY = "recent_properties";

export const getRecentProperties = () => {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const addRecentProperty = (property) => {
  let items = getRecentProperties();

  // remove duplicate
  items = items.filter((item) => item.id !== property.id);

  // add new at start
  items.unshift(property);

  // keep only last 5 viewed
  items = items.slice(0, 5);

  localStorage.setItem(KEY, JSON.stringify(items));
};