// promisify.js
// Imported for its side effect only. ES modules are evaluated once, so the
// Gio methods are promisified exactly once no matter who imports this.
import Gio from 'gi://Gio';

Gio._promisify(Gio.File.prototype, 'load_contents_async', 'load_contents_finish');
Gio._promisify(Gio.File.prototype, 'replace_contents_async', 'replace_contents_finish');
