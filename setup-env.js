#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🍌 Nano Banana Image Generator - Environment Setup\n');

console.log('This script will help you set up your environment variables for the image generator.\n');

console.log('You need an OpenRouter API key to generate images.');
console.log('Get one from: https://openrouter.ai/keys\n');

rl.question('Enter your OpenRouter API key: ', (apiKey) => {
  if (!apiKey.trim()) {
    console.log('\n❌ API key cannot be empty. Please run the script again with a valid key.');
    rl.close();
    return;
  }

  const envContent = `# OpenRouter API Key for image generation
# Get your API key from: https://openrouter.ai/keys
OPENROUTER_API_KEY=${apiKey.trim()}
`;

  const envPath = path.join(process.cwd(), '.env.local');

  try {
    fs.writeFileSync(envPath, envContent);
    console.log('\n✅ Environment file created successfully!');
    console.log(`📁 File location: ${envPath}`);
    console.log('\n🔑 Your API key has been saved.');
    console.log('\n📋 Next steps:');
    console.log('1. Restart your development server');
    console.log('2. Try generating an image');
    console.log('\n⚠️  Important: Never commit this file to version control!');
    console.log('   The .env.local file is already in .gitignore');
  } catch (error) {
    console.error('\n❌ Error creating environment file:', error.message);
    console.log('\n📝 Manual setup:');
    console.log('1. Create a file named .env.local in your project root');
    console.log(`2. Add this line: OPENROUTER_API_KEY=${apiKey.trim()}`);
    console.log('3. Save the file and restart your development server');
  }

  rl.close();
});

rl.on('close', () => {
  console.log('\n🚀 Happy image generating!');
});
