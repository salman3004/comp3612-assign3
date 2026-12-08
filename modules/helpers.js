/*
   Small helper functions shared by all the route files.
*/

/* Send the matching items as JSON, or a "not found" message if there are none. */
export function sendResults(res, results, message) {
   if (results.length > 0) {
      res.json(results);
   } else {
      res.status(404).json({ message });
   }
}

/* Compare two strings without caring about upper or lower case. */
export function sameText(a, b) {
   return a.toLowerCase() === b.toLowerCase();
}
