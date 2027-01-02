/**
 * Loads every store before backing up or deleting, so data belonging to a page
 * that has not been opened yet is never missed. Add new stores here.
 */
import './journal.js';
import './learning.js';
import './roundtables.js';
import './scenarios.js';
import './sessions.js';
import './settings.js';

export { clearAllStores, exportAllStores } from './persistence/store.js';
