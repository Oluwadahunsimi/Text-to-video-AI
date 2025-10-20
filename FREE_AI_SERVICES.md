# Free AI Video Services Integration Guide

## 🆓 Completely FREE Options

### 1. **Stable Video Diffusion** (100% Free)
- **No API key required**
- **No credit limits**
- **Runs locally on your machine**
- **Quality**: Good for basic videos

```bash
# Install locally
pip install diffusers transformers torch
```

### 2. **RunwayML** (Free Tier)
- **Free credits**: 125 seconds/month
- **API available**
- **High quality videos**
- **Sign up**: https://runwayml.com

### 3. **Pika Labs** (Free Tier)
- **Free credits**: Limited per day
- **Discord bot available**
- **Good quality**
- **Join**: https://pika.art

### 4. **Luma AI** (Free Tier)
- **Free credits**: Limited per month
- **High quality**
- **API available**
- **Sign up**: https://lumalabs.ai

## 🔧 How to Integrate

### Option 1: Stable Video Diffusion (Recommended for Free)
```typescript
// Add to your service
import { pipeline } from '@huggingface/transformers';

export const generateVideoWithSVD = async (prompt: string) => {
  const pipe = await pipeline('text-to-video', 'stabilityai/stable-video-diffusion');
  const result = await pipe(prompt);
  return result;
};
```

### Option 2: RunwayML API
```typescript
// Add to your service
export const generateVideoWithRunway = async (prompt: string) => {
  const response = await fetch('https://api.runwayml.com/v1/image_to_video', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.RUNWAY_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt: prompt,
      // other parameters
    }),
  });
  return response.json();
};
```

## 🚀 Quick Setup

1. **For Stable Video Diffusion** (100% free):
   ```bash
   npm install @huggingface/transformers
   ```

2. **For RunwayML** (free tier):
   - Sign up at runwayml.com
   - Get API key
   - Add to `.env.local`:
     ```
     RUNWAY_API_KEY=your_key_here
     ```

3. **Update the service** to use real APIs instead of sample videos

## 💡 Current Status

The app currently uses **sample videos** for demonstration. To use real AI generation:

1. Choose one of the free services above
2. Follow their setup instructions
3. Replace the sample video logic in `services/geminiService.ts`
4. Add the real API calls

## ⚠️ Important Notes

- **Veo 3 is NOT free** - it requires paid Google Cloud credits
- **Free services have limits** - but they're generous for personal use
- **Stable Video Diffusion** is the only truly unlimited free option
- **RunwayML/Pika/Luma** have free tiers with monthly limits

Would you like me to implement integration with any of these free services?


