#!/usr/bin/env node

/**
 * Cinema Tickets System - Initialization Script
 * This script helps set up the project for first-time use
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🎬 Cinema Tickets System - Project Initialization\n');

// Questions for Firebase configuration
const questions = [
  {
    name: 'apiKey',
    question: '🔑 Enter your Firebase API Key:',
    required: true
  },
  {
    name: 'authDomain',
    question: '🌐 Enter your Firebase Auth Domain:',
    required: true
  },
  {
    name: 'projectId',
    question: '📋 Enter your Firebase Project ID:',
    required: true
  },
  {
    name: 'storageBucket',
    question: '💾 Enter your Firebase Storage Bucket:',
    required: true
  },
  {
    name: 'messagingSenderId',
    question: '📤 Enter your Firebase Messaging Sender ID:',
    required: true
  },
  {
    name: 'appId',
    question: '🆔 Enter your Firebase App ID:',
    required: true
  },
  {
    name: 'measurementId',
    question: '📊 Enter your Firebase Measurement ID (optional):',
    required: false
  }
];

const answers = {};
let currentQuestion = 0;

function askQuestion() {
  if (currentQuestion >= questions.length) {
    processAnswers();
    return;
  }

  const q = questions[currentQuestion];
  rl.question(`${q.question} `, (answer) => {
    if (q.required && !answer.trim()) {
      console.log('❌ This field is required. Please try again.\n');
      askQuestion();
      return;
    }
    
    answers[q.name] = answer.trim();
    currentQuestion++;
    askQuestion();
  });
}

function processAnswers() {
  console.log('\n🔄 Processing configuration...\n');
  
  try {
    // Create .env file
    const envContent = `# Firebase Configuration
# Generated on ${new Date().toISOString()}

REACT_APP_FIREBASE_API_KEY=${answers.apiKey}
REACT_APP_FIREBASE_AUTH_DOMAIN=${answers.authDomain}
REACT_APP_FIREBASE_PROJECT_ID=${answers.projectId}
REACT_APP_FIREBASE_STORAGE_BUCKET=${answers.storageBucket}
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=${answers.messagingSenderId}
REACT_APP_FIREBASE_APP_ID=${answers.appId}
REACT_APP_FIREBASE_MEASUREMENT_ID=${answers.measurementId || ''}

# Development settings
REACT_APP_DEV_MODE=true
REACT_APP_DEBUG=true
`;

    fs.writeFileSync('.env', envContent);
    console.log('✅ Created .env file with Firebase configuration');

    // Update firebase.json with project ID
    const firebaseJsonPath = path.join(__dirname, '..', 'firebase.json');
    if (fs.existsSync(firebaseJsonPath)) {
      const firebaseJson = JSON.parse(fs.readFileSync(firebaseJsonPath, 'utf8'));
      firebaseJson.hosting = firebaseJson.hosting || {};
      firebaseJson.hosting.projectId = answers.projectId;
      fs.writeFileSync(firebaseJsonPath, JSON.stringify(firebaseJson, null, 2));
      console.log('✅ Updated firebase.json with project ID');
    }

    // Create environment check file
    const envCheckContent = `// Environment check
export const isDevelopment = process.env.REACT_APP_DEV_MODE === 'true';
export const isDebug = process.env.REACT_APP_DEBUG === 'true';

// Firebase config
export const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID
};

// Validate config
export const isConfigValid = () => {
  return !!(
    process.env.REACT_APP_FIREBASE_API_KEY &&
    process.env.REACT_APP_FIREBASE_AUTH_DOMAIN &&
    process.env.REACT_APP_FIREBASE_PROJECT_ID
  );
};
`;

    const envCheckPath = path.join(__dirname, '..', 'src', 'config', 'environment.js');
    const configDir = path.dirname(envCheckPath);
    if (!fs.existsSync(configDir)) {
      fs.mkdirSync(configDir, { recursive: true });
    }
    fs.writeFileSync(envCheckPath, envCheckContent);
    console.log('✅ Created environment configuration file');

    // Create a setup complete marker
    const setupInfo = {
      timestamp: new Date().toISOString(),
      projectId: answers.projectId,
      version: '1.0.0'
    };
    fs.writeFileSync('.setup-complete.json', JSON.stringify(setupInfo, null, 2));

    console.log('\n🎉 Project initialization completed successfully!\n');
    console.log('📋 Next steps:');
    console.log('1. Run: npm install');
    console.log('2. Run: npm start');
    console.log('3. Open http://localhost:3000 in your browser');
    console.log('4. Register a new account to get started\n');

    console.log('🔧 Optional: Configure Firebase Hosting');
    console.log('1. Run: npm install -g firebase-tools');
    console.log('2. Run: firebase login');
    console.log('3. Run: firebase init hosting');
    console.log('4. Run: npm run build');
    console.log('5. Run: firebase deploy\n');

    console.log('📚 Documentation:');
    console.log('- README.md: Complete project documentation');
    console.log('- DEMO.md: Demo guide and test users');
    console.log('- PROJECT_SUMMARY.md: Project overview');
    console.log('- ARCHITECTURE.md: Technical architecture\n');

  } catch (error) {
    console.error('❌ Error during initialization:', error.message);
    process.exit(1);
  }
  
  rl.close();
}

// Check if already initialized
if (fs.existsSync('.setup-complete.json')) {
  console.log('⚠️  Project appears to be already initialized.');
  console.log('If you want to re-initialize, delete .setup-complete.json and run this script again.\n');
  rl.close();
  process.exit(0);
}

// Start initialization
console.log('📝 Please provide your Firebase configuration details:\n');
askQuestion();