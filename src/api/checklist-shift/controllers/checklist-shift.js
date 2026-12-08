'use strict';

/**
 * checklist-shift controller. Server API token only (see schema description).
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::checklist-shift.checklist-shift');
