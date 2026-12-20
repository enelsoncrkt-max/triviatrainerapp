const dataFiles = {
  world: './globe-countries.json',
  states: './globe-us-states.json',
};

const cachedData = new Map();

export function loadMapData(kind = 'world') {
  const type = kind === 'states' ? 'states' : 'world';
  if (cachedData.has(type)) return cachedData.get(type);

  const request = fetch(new URL(dataFiles[type], import.meta.url))
    .then((response) => {
      if (!response.ok) throw new Error(`Could not load the ${type} map data.`);
      return response.json();
    })
    .then((rows) => {
      if (!Array.isArray(rows)) throw new Error(`The ${type} map data is not a list.`);
      const outlines = type === 'world' ? window.WORLD_OUTLINES : window.US_OUTLINES;
      if (!outlines) throw new Error(`The ${type} map outlines are not ready.`);
      const places = rows.map((row) => {
        const id = type === 'world' ? String(row.cca2 || '').toLowerCase() : String(row.code || '').toUpperCase();
        if (!row.name || !id) return null;
        return {
          ...row,
          id,
          outline: type === 'world' ? outlines[id] || null : outlines[row.name] || null,
        };
      }).filter(Boolean);
      const expected = type === 'world' ? 195 : 50;
      if (places.length !== expected) throw new Error(`Expected ${expected} ${type === 'world' ? 'countries' : 'states'}, found ${places.length}.`);
      return places;
    })
    .catch((error) => {
      cachedData.delete(type);
      throw error;
    });

  cachedData.set(type, request);
  return request;
}
