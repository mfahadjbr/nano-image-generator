# Setup Guide for Nano Banana Image Generator

## Environment Variables

To use this image generation tool, you need to set up the following environment variable:

### 1. OpenRouter API Key

The application requires an OpenRouter API key to generate images. Here's how to get one:

1. Visit [OpenRouter](https://openrouter.ai/)
2. Sign up for an account
3. Go to your [API Keys page](https://openrouter.ai/keys)
4. Create a new API key
5. Copy the API key

### 2. Setting Environment Variables

#### Option A: Create a `.env.local` file (Recommended for development)

Create a file named `.env.local` in the root directory of your project:

```bash
# .env.local
OPENROUTER_API_KEY=your_actual_api_key_here
```

**Important:** Replace `your_actual_api_key_here` with your actual OpenRouter API key.

#### Option B: Set environment variables in your system

**Windows (PowerShell):**
```powershell
$env:OPENROUTER_API_KEY="your_actual_api_key_here"
```

**Windows (Command Prompt):**
```cmd
set OPENROUTER_API_KEY=your_actual_api_key_here
```

**macOS/Linux:**
```bash
export OPENROUTER_API_KEY="your_actual_api_key_here"
```

### 3. Restart Your Development Server

After setting the environment variable, restart your development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

## Troubleshooting

### Common Issues

1. **"API key not configured" error**
   - Make sure you've created the `.env.local` file
   - Ensure the file is in the root directory of your project
   - Restart your development server after adding the environment variable

2. **"Invalid API key" error**
   - Verify your OpenRouter API key is correct
   - Check if your API key has sufficient credits/quota

3. **Rate limit errors**
   - OpenRouter has rate limits on free tier accounts
   - Wait a few minutes before trying again
   - Consider upgrading your OpenRouter plan for higher limits

4. **"OpenRouter API error: 405 - No response" error**
   - This means the API endpoint or method is incorrect
   - The app now uses the correct `/api/v1/chat/completions` endpoint
   - Uses the `google/gemini-2.5-flash-image-preview:free` model (same as your working n8n workflow)
   - Run `npm run test-api` to verify your API key works with this model

7. **"No image URL generated" error**
   - Try a different, simpler prompt
   - Some prompts may be filtered by content policies
   - Check if the prompt contains inappropriate content

### Testing Your Setup

Run the API test to diagnose issues:

```bash
npm run test-api
```

This will:
- Verify your API key is working
- Check available image generation models
- Test image generation with a simple prompt
- Show detailed error messages if something fails

### Verification

To verify your setup is working:

1. Check the browser console for any error messages
2. Look for the log message: `[v0] API key found, length: X` in your terminal
3. Run `npm run test-api` to test the API directly
4. Try generating a simple image with a basic prompt

## Security Notes

- Never commit your `.env.local` file to version control
- The `.env.local` file is already included in `.gitignore`
- Keep your API key secure and don't share it publicly
- Consider using environment variables in production deployments

## Support

If you continue to experience issues:

1. Check the browser console for detailed error messages
2. Verify your OpenRouter account status and API key validity
3. Ensure you have sufficient credits in your OpenRouter account
