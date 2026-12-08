'use strict';

/**
 * checklist-shift service. Server API token only (see schema description).
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::checklist-shift.checklist-shift');
