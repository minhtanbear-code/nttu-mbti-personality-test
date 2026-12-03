// Script tự động đẩy toàn bộ Media (Logo, Hình ảnh, Âm thanh, Video) lên Supabase Storage
// Cách chạy: thiết lập SUPABASE_URL và SUPABASE_SERVICE_ROLE_KEY rồi chạy: npm.cmd run upload-media
const fs = require('node:fs');
const path = require('node:path');
const { createClient } = require('@supabase/supabase-js');

// Tự động đọc file .env nếu có
const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
    }
  }
}

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const BUCKET_NAME = process.env.SUPABASE_STORAGE_BUCKET || 'nttu-media';

if (!SUPABASE_URL || !SUPABASE_KEY || SUPABASE_URL.includes('your-project-id')) {
  console.error('Vui lòng cấu hình SUPABASE_URL và SUPABASE_SERVICE_ROLE_KEY trong file .env trước khi tải media lên.');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false }
});

const CONTENT_TYPES = {
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.pdf': 'application/pdf'
};

function walkFiles(dir, baseDir = dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, baseDir));
    } else {
      const rel = path.relative(baseDir, full).replace(/\\/g, '/');
      results.push({ fullPath: full, remotePath: rel });
    }
  }
  return results;
}

async function main() {
  console.log(`Đang kiểm tra / khởi tạo bucket "${BUCKET_NAME}" trên Supabase Storage...`);
  const { data: buckets } = await supabase.storage.listBuckets();
  const exists = (buckets || []).some((b) => b.name === BUCKET_NAME);

  if (!exists) {
    const { error: createErr } = await supabase.storage.createBucket(BUCKET_NAME, {
      public: true
    });
    if (createErr) {
      throw new Error(`Không thể tạo bucket ${BUCKET_NAME}: ${createErr.message}`);
    }
    console.log(`Đã tạo mới bucket công khai: ${BUCKET_NAME}`);
  }

  const assetsDir = path.join(__dirname, '..', 'public', 'assets');
  const files = walkFiles(assetsDir);

  if (files.length === 0) {
    console.log('Không tìm thấy tệp nào trong public/assets.');
    return;
  }

  for (const f of files) {
    const ext = path.extname(f.fullPath).toLowerCase();
    const contentType = CONTENT_TYPES[ext] || 'application/octet-stream';
    const buffer = fs.readFileSync(f.fullPath);

    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(f.remotePath, buffer, {
        contentType,
        upsert: true
      });

    if (error) {
      console.error(`✗ Lỗi tải lên ${f.remotePath}:`, error.message);
    } else {
      const { data: pub } = supabase.storage.from(BUCKET_NAME).getPublicUrl(f.remotePath);
      console.log(`✓ Đã tải lên: ${f.remotePath} -> ${pub.publicUrl}`);
    }
  }

  console.log('\nHoàn tất đồng bộ toàn bộ Media lên Supabase Storage!');
}

main().catch((err) => {
  console.error('Lỗi:', err.message);
  process.exit(1);
});
