#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Check if .env.local exists and read the API key
const envPath = path.join(process.cwd(), '.env.local');
let apiKey = null;

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/OPENROUTER_API_KEY=(.+)/);
  if (match) {
    apiKey = match[1].trim();
  }
}

if (!apiKey) {
  console.log('❌ No API key found. Please run: npm run setup');
  process.exit(1);
}

console.log('🔑 API key found, length:', apiKey.length);
console.log('🧪 Testing OpenRouter API...\n');

// Test the API with a simple request
async function testAPI() {
  try {
    // First, let's check what models are available
    console.log('📋 Checking available models...');
    
    const modelsResponse = await fetch('https://openrouter.ai/api/v1/models', {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      }
    });

    if (modelsResponse.ok) {
      const modelsData = await modelsResponse.json();
      console.log('✅ Models API working');
      
      // Look for image generation models
      const imageModels = modelsData.data?.filter(model => 
        model.id.includes('dall-e') || 
        model.id.includes('claude') || 
        model.id.includes('gemini') ||
        model.id.includes('image')
      );
      
      if (imageModels && imageModels.length > 0) {
        console.log('\n🎨 Available image generation models:');
        imageModels.forEach(model => {
          console.log(`  - ${model.id} (${model.pricing?.prompt || 'N/A'})`);
        });
      } else {
        console.log('\n⚠️  No image generation models found');
      }
    } else {
      console.log('❌ Models API failed:', modelsResponse.status);
      const errorText = await modelsResponse.text();
      console.log('Error:', errorText);
    }

    // Now test image generation using the same approach as the working n8n workflow
    console.log('\n🎨 Testing Gemini image generation...');
    
    const imageResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://nano-banana.vercel.app',
        'X-Title': 'Nano Banana Image Generator',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash-image-preview:free',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'A cute nano-sized banana wearing sunglasses on a tropical beach'
              }
            ]
          }
        ]
      }),
    });

    console.log('📊 Gemini image generation response status:', imageResponse.status);
    
    if (imageResponse.ok) {
      const imageData = await imageResponse.json();
      console.log('✅ Gemini image generation working!');
      
      // Check for image URL in the response
      const imageUrl = imageData.choices?.[0]?.message?.images?.[0]?.image_url?.url;
      if (imageUrl) {
        console.log('📸 Generated image URL:', imageUrl);
      } else {
        console.log('⚠️  No image URL found in response');
        console.log('Response structure:', JSON.stringify(imageData, null, 2));
      }
    } else {
      const errorText = await imageResponse.text();
      console.log('❌ Gemini image generation failed:');
      console.log('Status:', imageResponse.status);
      console.log('Error:', errorText);
      
      // Try to parse JSON error
      try {
        const errorJson = JSON.parse(errorText);
        if (errorJson.error) {
          console.log('Error details:', errorJson.error);
        }
      } catch (e) {
        // Not JSON, that's fine
      }
    }

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testAPI();
