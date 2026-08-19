import fs from 'fs';
import path from 'path';
import https from 'https';
import { createClient } from '@supabase/supabase-js';

// Load env.local manually before importing lib/supabase
const envPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, 'utf8');
  content.split('\n').forEach(line => {
    const parts = line.split('=');
    if (parts.length >= 2) {
      process.env[parts[0].trim()] = parts.slice(1).join('=').trim();
    }
  });
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY || '';

if (!supabaseUrl || !supabaseSecretKey) {
  console.error("Error: Missing Supabase credentials in .env.local!");
  process.exit(1);
}

const customFetch = (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
  return new Promise((resolve, reject) => {
    let url: string;
    if (typeof input === 'string') {
      url = input;
    } else if (input instanceof URL) {
      url = input.toString();
    } else {
      url = input.url;
    }
    const options = (init as any) || {};
    const urlObj = new URL(url);
    const headers: Record<string, string> = {};
    if (options.headers) {
      if (typeof options.headers.forEach === 'function') {
        options.headers.forEach((value: string, key: string) => {
          headers[key] = value;
        });
      } else if (typeof options.headers.entries === 'function') {
        for (const [key, value] of options.headers.entries()) {
          headers[key] = value;
        }
      } else {
        Object.assign(headers, options.headers);
      }
    }
    
    const reqOptions: https.RequestOptions = {
      method: options.method || 'GET',
      headers: headers,
      host: urlObj.hostname,
      path: urlObj.pathname + urlObj.search,
      port: urlObj.port || (urlObj.protocol === 'https:' ? 443 : 80),
    };

    const req = https.request(reqOptions, (res) => {
      const chunks: any[] = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => {
        const buffer = Buffer.concat(chunks);
        const text = buffer.toString('utf8');
        
        resolve({
          ok: res.statusCode ? (res.statusCode >= 200 && res.statusCode < 300) : false,
          status: res.statusCode || 200,
          statusText: res.statusMessage || '',
          text: async () => text,
          json: async () => JSON.parse(text),
          headers: {
            get: (name: string) => res.headers[name.toLowerCase()] as string || null,
          }
        } as any);
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    if (options.body) {
      req.write(options.body);
    }
    req.end();
  });
};

// Initialize Supabase Client
console.log(`Supabase URL length: ${supabaseUrl.length}, starts with: ${supabaseUrl.substring(0, 10)}`);
console.log("Supabase Client initialized with Secret Key (custom HTTPS fetch)");
const supabase = createClient(supabaseUrl, supabaseSecretKey, {
  global: {
    fetch: customFetch
  }
});

async function migrate() {
  console.log("Loading products from data/products.json...");
  const productsFilePath = path.resolve(process.cwd(), 'data/products.json');
  if (!fs.existsSync(productsFilePath)) {
    console.error("Error: products.json file not found!");
    process.exit(1);
  }

  const rawData = fs.readFileSync(productsFilePath, 'utf8');
  const products = JSON.parse(rawData);

  console.log(`Mapping ${products.length} products to database schema...`);
  
  // Transform products from CamelCase mock json format to SnakeCase Postgres format
  const mappedProducts = products.map((p: any) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    rating: p.rating,
    reviews_count: p.reviewsCount,
    image: p.image,
    image_alt: p.imageAlt || null,
    category: p.category,
    tag: p.tag || null,
    is_new: p.isNew !== undefined ? p.isNew : false,
    is_sale: p.isSale !== undefined ? p.isSale : false,
    discount_price: p.discountPrice || null,
    description: p.description,
    sizes: p.sizes || [],
    colors: p.colors || []
  }));

  console.log("Uploading products using Supabase .upsert() (idempotent run)...");
  
  try {
    const { data, error } = await supabase
      .from('products')
      .upsert(mappedProducts, { onConflict: 'id' });

    if (error) {
      console.error("Error: Migration failed with response error!");
      console.error(JSON.stringify(error, null, 2));
    } else {
      console.log("Success: Migration completed! All products successfully written to Supabase.");
    }
  } catch (err: any) {
    console.error("Caught Exception during migration execute:", err);
    if (err.stack) console.error(err.stack);
  }
}

migrate();
