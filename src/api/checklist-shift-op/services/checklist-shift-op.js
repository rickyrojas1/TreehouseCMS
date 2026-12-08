'use strict';

/**
 * checklist-shift-op service. Server API token only (see schema description).
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::checklist-shift-op.checklist-shift-op');
