import fs from 'fs';

/**
 * Reads test data from test-data/testdata.json and returns the value for a key.
 *
 * @param {string} key - Property name whose value should be retrieved.
 * @returns {*} The value associated with the key, or undefined if the key is not present.
 *
 * @example
 * const loginData = getTestData('login');
 * await page.fill('#username', loginData.username);
 */
export function getTestData(key){
 const data=JSON.parse(fs.readFileSync('./test-data/testdata.json'))
 return data[key]
}


