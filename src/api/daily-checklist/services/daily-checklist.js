'use strict';

/**
 * daily-checklist service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::daily-checklist.daily-checklist');
