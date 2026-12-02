import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { MongoClient } from 'mongodb';

const DATA_DIR = path.resolve(process.cwd(), 'backend', 'data');
const JSON_DB_FILE = path.join(DATA_DIR, 'db.json');

class HeratDatabase {
  constructor() {
    this.users = [];
    this.offices = [];
    this.properties = [];
    this.inquiries = [];

    this.isMongoOnline = false;
    this.storageMode = 'json_db'; // 'mongodb' | 'json_db'
    this.mongoClient = null;
    this.mongoDb = null;
    this.mongoUri = process.env.MONGODB_URI || '';

    // Ensure data directory exists
    if (!fs.existsSync(DATA_DIR)) {
      try {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      } catch (err) {
        console.error('[Database] Error creating data directory:', err);
      }
    }

    // 1. Initial load from local JSON DB or Seed
    this.loadFromJsonDb();

    // 2. Asynchronously attempt MongoDB connection if configured
    this.initMongo();
  }

  // --- Seed Data Generator ---
  getInitialSeedData() {
    const defaultPasswordHash = bcrypt.hashSync('123456', 10);

    const users = [
      {
        id: 'usr-admin',
        name: 'مدیر کل سیستم املاک هرات',
        email: 'admin@amlakherat.af',
        phone: '0799001122',
        role: 'admin',
        createdAt: new Date().toISOString(),
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        passwordHash: defaultPasswordHash,
      },
      {
        id: 'usr-owner-1',
        name: 'حاجی محمد اسماعیل هروی',
        email: 'owner@abrisham.af',
        phone: '0799112233',
        role: 'office_owner',
        officeId: 'off-1',
        createdAt: new Date().toISOString(),
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        passwordHash: defaultPasswordHash,
      },
      {
        id: 'usr-owner-2',
        name: 'مهندس احمد شاه رحیمی',
        email: 'owner@morvarid.af',
        phone: '0788223344',
        role: 'office_owner',
        officeId: 'off-2',
        createdAt: new Date().toISOString(),
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
        passwordHash: defaultPasswordHash,
      },
      {
        id: 'usr-owner-3',
        name: 'استاد عبدالقیوم صادقی',
        email: 'owner@kaj.af',
        phone: '0700334455',
        role: 'office_owner',
        officeId: 'off-3',
        createdAt: new Date().toISOString(),
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
        passwordHash: defaultPasswordHash,
      },
      {
        id: 'usr-buyer-1',
        name: 'فرهاد احمدی',
        email: 'user@gmail.com',
        phone: '0799887766',
        role: 'user',
        createdAt: new Date().toISOString(),
        passwordHash: defaultPasswordHash,
      },
    ];

    const offices = [
      {
        id: 'off-1',
        ownerId: 'usr-owner-1',
        officeName: 'رهنمای معاملات ابریشم هرات',
        ownerName: 'حاجی محمد اسماعیل هروی',
        phone: '0799112233',
        whatsapp: '+93799112233',
        telegram: '@abrisham_realestate',
        instagram: 'abrisham.herat',
        district: 'شهر نو',
        fullAddress: 'هرات، شهر نو، روبروی پارک ملت، مارکیت ابریشم، منزل اول',
        logoUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=300&q=80',
        description: 'با بیش از ۱۵ سال سابقه درخشان در زمینه خرید، فروش، کرایه و رهن انواع حویلی، آپارتمان، زمین و دکان در سراسر شهر هرات. تایید شده توسط ریاست عدلیه ولایت هرات.',
        isApproved: true,
        rating: 4.9,
        createdAt: '2025-01-10T10:00:00Z',
      },
      {
        id: 'off-2',
        ownerId: 'usr-owner-2',
        officeName: 'رهنمای معاملات مروارید هرات',
        ownerName: 'مهندس احمد شاه رحیمی',
        phone: '0788223344',
        whatsapp: '+93788223344',
        telegram: '@morvarid_amlak',
        instagram: 'morvarid_herat_amlak',
        district: 'ناحیه ۲ (چوک گل‌ها / جاده ولایت)',
        fullAddress: 'هرات، جاده ولایت، نبرش چوک گل‌ها، برج تجارتی مروارید، دفتر ۱۰۴',
        logoUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=300&q=80',
        description: 'تخصص در فروش و اجاره آپارتمان‌های لوکس، بلندمنزل‌ها و املاک تجارتی در بهترین موقعیت‌های شهر هرات با ثبت سند رسمی و معتبر.',
        isApproved: true,
        rating: 4.8,
        createdAt: '2025-02-01T12:00:00Z',
      },
      {
        id: 'off-3',
        ownerId: 'usr-owner-3',
        officeName: 'رهنمای معاملات کاج هرات',
        ownerName: 'استاد عبدالقیوم صادقی',
        phone: '0700334455',
        whatsapp: '+93700334455',
        telegram: '@kaj_herat_office',
        district: 'ناحیه ۴ (بکرآباد / دروازه خوش)',
        fullAddress: 'هرات، بکرآباد، خیابان اصلی، جنب مسجد جامع بکرآباد',
        logoUrl: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=300&q=80',
        description: 'دفتر جدیدالتاسیس با کادر جوان و مشاورین مجرب جهت مشاوره رایگان قیمت‌گذاری و معامله امن املاک مسکونی و تجارتی.',
        isApproved: false,
        rating: 4.5,
        createdAt: '2026-08-01T09:00:00Z',
      },
    ];

    const properties = [
      {
        id: 'prop-1',
        officeId: 'off-1',
        title: 'حویلی مدرن دوطبقه ۲۵۰ متر مربع در شهر نو هرات',
        propertyType: 'house',
        purpose: 'sale',
        priceUSD: 85000,
        priceAFN: 5950000,
        areaSqm: 250,
        areaUnit: 'sqm',
        rooms: 5,
        floor: 2,
        totalFloors: 2,
        district: 'شهر نو',
        fullAddress: 'هرات، شهر نو، خیابان سوم، نزدیک به لیسه گوهرشاد',
        description: 'حویلی شیک و مدرن، دارای ۵ اتاق خواب بزرگ با حمام مجزا، سالن پذیرایی مجلل با گچ‌بری حرفه‌ای، آشپزخانه مجهز، حیاط دلباز با گنجایش ۲ موتر، چاه آب عمیق و برق مستقل. قباله شرعی و سند پاک.',
        condition: 'در حد نو (کم‌کارکرد)',
        status: 'available',
        isFeatured: true,
        images: [
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80',
        ],
        contactPhone: '0799112233',
        createdAt: '2026-08-01T10:00:00Z',
        updatedAt: '2026-08-01T10:00:00Z',
        viewsCount: 142,
      },
      {
        id: 'prop-2',
        officeId: 'off-2',
        title: 'آپارتمان لوکس ۳ اتاق خوابه در جاده ولایت هرات',
        propertyType: 'apartment',
        purpose: 'sale',
        priceUSD: 48000,
        priceAFN: 3360000,
        areaSqm: 140,
        areaUnit: 'sqm',
        rooms: 3,
        floor: 4,
        totalFloors: 7,
        district: 'ناحیه ۲ (چوک گل‌ها / جاده ولایت)',
        fullAddress: 'هرات، جاده ولایت، معصومیه، برج آفتاب، طبقه چهارم',
        description: 'آپارتمان فوق‌العاده شیک با ویوی عالی به شهر، دارای مرکز گرمی، سیستم لفت هوشمند فعال، پارکینگ اختصاصی در زیرزمین، سیستم امنیتی و کمره مداربسته، بالکن بزرگ و آفتاب‌گیر.',
        condition: 'نوساز و کلید نخورده',
        status: 'available',
        isFeatured: true,
        images: [
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80',
        ],
        contactPhone: '0788223344',
        createdAt: '2026-08-02T14:30:00Z',
        updatedAt: '2026-08-02T14:30:00Z',
        viewsCount: 215,
      },
      {
        id: 'prop-3',
        officeId: 'off-1',
        title: 'نمره زمین مسکونی ۴ بسوه در منطقه بکرآباد هرات',
        propertyType: 'land',
        purpose: 'sale',
        priceUSD: 32000,
        priceAFN: 2240000,
        areaSqm: 400,
        areaUnit: 'biswah',
        rooms: 0,
        district: 'ناحیه ۴ (بکرآباد / دروازه خوش)',
        fullAddress: 'هرات، بکرآباد، نبرش کوچه ۱۵، نزدیک به سرک اسفالت',
        description: 'نمره زمین عالی برای ساخت حویلی یا آپارتمان، دارای بر ۱۶ متر، ابعاد منظم، کوچه ۱۰ متری اسفالت، دسترسی به آب و برق، سند قباله شرعی بنام خریدار.',
        condition: 'معمولی و قابل سکونت',
        status: 'available',
        isFeatured: false,
        images: [
          'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&w=1000&q=80',
        ],
        contactPhone: '0799112233',
        createdAt: '2026-08-03T11:15:00Z',
        updatedAt: '2026-08-03T11:15:00Z',
        viewsCount: 98,
      },
      {
        id: 'prop-4',
        officeId: 'off-2',
        title: 'دکان تجارتی سرک اصلی چوک گل‌ها هرات',
        propertyType: 'shop',
        purpose: 'rent',
        priceUSD: 400,
        priceAFN: 28000,
        areaSqm: 35,
        areaUnit: 'sqm',
        rooms: 1,
        floor: 1,
        totalFloors: 4,
        district: 'ناحیه ۲ (چوک گل‌ها / جاده ولایت)',
        fullAddress: 'هرات، چوک گل‌ها، مارکیت صرافی‌ها، طبقه همکف',
        description: 'دکان عالی با موقعیت بی‌نظیر برای صرافی، طلارفروشی، یا نمایندگی برندهای معتبر. دارای دکوراسیون شیشه‌ای، سیستم دزدگیر، شتر گلوله‌پژوه و تهویه هوای مطبوع.',
        condition: 'کاملاً بازسازی شده',
        status: 'available',
        isFeatured: true,
        images: [
          'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
        ],
        contactPhone: '0788223344',
        createdAt: '2026-08-04T08:00:00Z',
        updatedAt: '2026-08-04T08:00:00Z',
        viewsCount: 180,
      },
      {
        id: 'prop-5',
        officeId: 'off-1',
        title: 'باغ ویلایی تفریحی ۵ جریب در ولسوالی گذره هرات',
        propertyType: 'garden',
        purpose: 'sale',
        priceUSD: 65000,
        priceAFN: 4550000,
        areaSqm: 10000,
        areaUnit: 'jareeb',
        rooms: 3,
        district: 'ولسوالی گذره',
        fullAddress: 'هرات، ولسوالی گذره، نزدیک به سرک میدان هوایی هرات',
        description: 'باغ سرسبز و مثمر دارای درختان انگور، پسته و سیب. دارای ساختمان ویلایی ۱۲۰ متر با استخر شنا، چاه آب عمیق سولاری، برق ۳ فاز و دیوارهای کانکریتی دور تا دور.',
        condition: 'در حد نو (کم‌کارکرد)',
        status: 'available',
        isFeatured: true,
        images: [
          'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
        ],
        contactPhone: '0799112233',
        createdAt: '2026-08-04T12:00:00Z',
        updatedAt: '2026-08-04T12:00:00Z',
        viewsCount: 310,
      },
      {
        id: 'prop-6',
        officeId: 'off-2',
        title: 'آپارتمان ۲ اتاق خوابه شیک جهت گروی (رهن) در پای منارها',
        propertyType: 'apartment',
        purpose: 'mortgage',
        priceUSD: 12000,
        priceAFN: 840000,
        areaSqm: 95,
        areaUnit: 'sqm',
        rooms: 2,
        floor: 3,
        totalFloors: 5,
        district: 'ناحیه ۳ (خیابان / پای منارها)',
        fullAddress: 'هرات، پای منارها، روبروی مصلی، مجتمع مسکونی هریوا',
        description: 'آپارتمان بسیار تمیز جهت گروی به مدت یک‌سال، دارای کابینت ام‌دی‌اف، گازکشی، لفت فعال، آب شیرین شهر و محیطی امن و خانوادگی.',
        condition: 'در حد نو (کم‌کارکرد)',
        status: 'available',
        isFeatured: false,
        images: [
          'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1000&q=80',
        ],
        contactPhone: '0788223344',
        createdAt: '2026-08-04T16:20:00Z',
        updatedAt: '2026-08-04T16:20:00Z',
        viewsCount: 164,
      },
    ];

    const inquiries = [
      {
        id: 'inq-1',
        propertyId: 'prop-1',
        propertyTitle: 'حویلی مدرن دوطبقه ۲۵۰ متر مربع در شهر نو هرات',
        officeId: 'off-1',
        senderName: 'محمد یاسین',
        senderPhone: '0798112233',
        message: 'سلام وقت بخیر، آیا قیمت این حویلی تخفیف جزیی هم برای خریدار نقد دارد؟ چه زمانی امکان بازدید حضوری هست؟',
        status: 'pending',
        createdAt: '2026-08-04T18:00:00Z',
      },
    ];

    return { users, offices, properties, inquiries };
  }

  // --- Offline JSON Database Operations ---
  loadFromJsonDb() {
    try {
      if (fs.existsSync(JSON_DB_FILE)) {
        const raw = fs.readFileSync(JSON_DB_FILE, 'utf-8');
        const data = JSON.parse(raw);
        this.users = Array.isArray(data.users) ? data.users : [];
        this.offices = Array.isArray(data.offices) ? data.offices : [];
        this.properties = Array.isArray(data.properties) ? data.properties : [];
        this.inquiries = Array.isArray(data.inquiries) ? data.inquiries : [];
        console.log(`[JSON DB] Loaded persistent data from ${JSON_DB_FILE} (${this.properties.length} properties)`);
        return;
      }
    } catch (err) {
      console.warn('[JSON DB] Error reading db.json, falling back to seed:', err.message);
    }

    // Seed if file not found or corrupted
    const seed = this.getInitialSeedData();
    this.users = seed.users;
    this.offices = seed.offices;
    this.properties = seed.properties;
    this.inquiries = seed.inquiries;
    this.saveToJsonDb();
    console.log('[JSON DB] Initialized and saved default seed data to db.json');
  }

  saveToJsonDb() {
    try {
      const payload = {
        meta: {
          platform: 'Amlak Herat Real Estate System',
          lastSaved: new Date().toISOString(),
          version: '1.0.0',
        },
        users: this.users,
        offices: this.offices,
        properties: this.properties,
        inquiries: this.inquiries,
      };
      fs.writeFileSync(JSON_DB_FILE, JSON.stringify(payload, null, 2), 'utf-8');
    } catch (err) {
      console.error('[JSON DB] Failed to write db.json:', err.message);
    }
  }

  // --- MongoDB Operations ---
  async initMongo(customUri) {
    const uri = customUri || process.env.MONGODB_URI;
    if (!uri) {
      this.isMongoOnline = false;
      this.storageMode = 'json_db';
      console.log('[Database] No MONGODB_URI configured. Running in offline JSON DB mode (backend/data/db.json).');
      return;
    }

    this.mongoUri = uri;
    try {
      console.log('[Database] Attempting connection to MongoDB...');
      const client = new MongoClient(uri, {
        serverSelectionTimeoutMS: 3000,
        connectTimeoutMS: 3000,
      });

      await client.connect();
      // Test ping
      await client.db().command({ ping: 1 });

      this.mongoClient = client;
      this.mongoDb = client.db();
      this.isMongoOnline = true;
      this.storageMode = 'mongodb';
      console.log('[Database] Connected to MongoDB online! Database:', this.mongoDb.databaseName);

      // Synchronize data with MongoDB collections
      await this.syncWithMongo();
    } catch (err) {
      this.isMongoOnline = false;
      this.storageMode = 'json_db';
      console.warn(`[Database] MongoDB connection failed or offline (${err.message}). Seamlessly using offline JSON DB.`);
    }
  }

  async syncWithMongo() {
    if (!this.isMongoOnline || !this.mongoDb) return;

    try {
      const usersCol = this.mongoDb.collection('users');
      const officesCol = this.mongoDb.collection('offices');
      const propertiesCol = this.mongoDb.collection('properties');
      const inquiriesCol = this.mongoDb.collection('inquiries');

      const mongoPropCount = await propertiesCol.countDocuments();

      if (mongoPropCount === 0) {
        console.log('[MongoDB] Collections empty. Seeding MongoDB from local JSON DB...');
        if (this.users.length) await usersCol.insertMany(this.users.map(u => ({ ...u, _id: u.id })));
        if (this.offices.length) await officesCol.insertMany(this.offices.map(o => ({ ...o, _id: o.id })));
        if (this.properties.length) await propertiesCol.insertMany(this.properties.map(p => ({ ...p, _id: p.id })));
        if (this.inquiries.length) await inquiriesCol.insertMany(this.inquiries.map(i => ({ ...i, _id: i.id })));
        console.log('[MongoDB] Initial seed uploaded to MongoDB successfully.');
      } else {
        // Fetch latest data from MongoDB into memory
        const [uDocs, oDocs, pDocs, iDocs] = await Promise.all([
          usersCol.find({}).toArray(),
          officesCol.find({}).toArray(),
          propertiesCol.find({}).toArray(),
          inquiriesCol.find({}).toArray(),
        ]);

        this.users = uDocs.map(d => { const { _id, ...rest } = d; return { id: _id || rest.id, ...rest }; });
        this.offices = oDocs.map(d => { const { _id, ...rest } = d; return { id: _id || rest.id, ...rest }; });
        this.properties = pDocs.map(d => { const { _id, ...rest } = d; return { id: _id || rest.id, ...rest }; });
        this.inquiries = iDocs.map(d => { const { _id, ...rest } = d; return { id: _id || rest.id, ...rest }; });

        // Update local JSON cache
        this.saveToJsonDb();
        console.log(`[MongoDB] Synced ${this.properties.length} properties from MongoDB into local JSON DB.`);
      }
    } catch (err) {
      console.error('[MongoDB] Error during sync:', err.message);
    }
  }

  // --- Unified Persist Method ---
  // Call this whenever an entity is created, updated, or removed
  save(collectionName, item, action = 'upsert') {
    // 1. Always save to local JSON DB immediately
    this.saveToJsonDb();

    // 2. If MongoDB is online, asynchronously update MongoDB in the background
    if (this.isMongoOnline && this.mongoDb && collectionName && item) {
      this.syncItemToMongo(collectionName, item, action).catch(err => {
        console.warn(`[MongoDB Sync Error] ${collectionName}:`, err.message);
      });
    }
  }

  async syncItemToMongo(collectionName, item, action) {
    if (!this.isMongoOnline || !this.mongoDb) return;
    const col = this.mongoDb.collection(collectionName);
    const id = item.id || item._id;

    if (action === 'delete') {
      await col.deleteOne({ _id: id });
    } else {
      const doc = { ...item, _id: id };
      await col.replaceOne({ _id: id }, doc, { upsert: true });
    }
  }

  // Status reporter
  getStatus() {
    return {
      storageMode: this.storageMode,
      isMongoOnline: this.isMongoOnline,
      jsonDbPath: JSON_DB_FILE,
      mongoConfigured: Boolean(this.mongoUri),
      databaseName: this.isMongoOnline && this.mongoDb ? this.mongoDb.databaseName : 'N/A',
      counts: {
        users: this.users.length,
        offices: this.offices.length,
        properties: this.properties.length,
        inquiries: this.inquiries.length,
      },
      lastSaved: new Date().toISOString(),
    };
  }
}

export const db = new HeratDatabase();
