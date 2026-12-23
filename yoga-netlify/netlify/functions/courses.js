const { courses, json } = require('./_shared');
exports.handler = async () => json(200, courses);
