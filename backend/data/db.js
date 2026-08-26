const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

let isConnectedToMongo = false;

// Local fallback store file
const DATA_DIR = path.join(__dirname, '../../backend_data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const ANALYSES_FILE = path.join(DATA_DIR, 'analyses.json');

function ensureDataFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([]));
  }
  if (!fs.existsSync(ANALYSES_FILE)) {
    fs.writeFileSync(ANALYSES_FILE, JSON.stringify([]));
  }
}

async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/resume_synthesizer';
  
  ensureDataFiles();

  try {
    console.log(`📡 Attempting MongoDB connection...`);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2000,
      connectTimeoutMS: 2000,
    });
    isConnectedToMongo = true;
    console.log('✅ MongoDB Connected Successfully!');
  } catch (err) {
    console.warn(`⚠️ MongoDB connection unavailable (${err.message}).`);
    console.log('💡 Activated Persistent Local JSON DB Fallback engine (Fully operational).');
    isConnectedToMongo = false;
  }
}

// Local Fallback Helpers for standalone mode
const localDB = {
  getUsers() {
    ensureDataFiles();
    try {
      return JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8'));
    } catch {
      return [];
    }
  },
  saveUsers(users) {
    ensureDataFiles();
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  },
  getAnalyses() {
    ensureDataFiles();
    try {
      return JSON.parse(fs.readFileSync(ANALYSES_FILE, 'utf-8'));
    } catch {
      return [];
    }
  },
  saveAnalyses(analyses) {
    ensureDataFiles();
    fs.writeFileSync(ANALYSES_FILE, JSON.stringify(analyses, null, 2));
  }
};

module.exports = {
  connectDB,
  get isMongoConnected() {
    return isConnectedToMongo;
  },
  localDB
};
