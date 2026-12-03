// Script khởi tạo và kiểm tra hệ thống bảng SQLite Local
const { getLocalDatabaseOverview } = require('./db');

const overview = getLocalDatabaseOverview();
console.log('=== NTTU MBTI LOCAL DATABASE INITIALIZED ===');
console.log('Database Path:', overview.dbPath);
console.log('Table Row Counts:', overview.counts);
console.log('Tables Created:', overview.tableSchemas.map((t) => t.name).join(', '));
