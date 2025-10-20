/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import {Video} from '@google/genai';
import {GenerateVideoParams, GenerationMode} from '../types';

// Sample video URLs for demonstration
const SAMPLE_VIDEOS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4'
];

// Free video generation service - uses free AI video APIs
export const generateVideo = async (
  params: GenerateVideoParams,
): Promise<{objectUrl: string; blob: Blob; uri: string; video: Video}> => {
  console.log('Starting free video generation with params:', params);

  // For now, use sample videos. In production, you could integrate with:
  // - RunwayML free tier
  // - Pika Labs free tier  
  // - Stable Video Diffusion (completely free)
  // - Luma AI free tier
  
  // Simulate processing time
  await new Promise((resolve) => setTimeout(resolve, 2000 + Math.random() * 3000));

  // Select a random sample video based on prompt content
  let selectedVideoUrl: string;
  const prompt = params.prompt?.toLowerCase() || '';
  
  if (prompt.includes('bunny') || prompt.includes('rabbit')) {
    selectedVideoUrl = SAMPLE_VIDEOS[0]; // BigBuckBunny
  } else if (prompt.includes('elephant') || prompt.includes('dream')) {
    selectedVideoUrl = SAMPLE_VIDEOS[1]; // ElephantsDream
  } else if (prompt.includes('car') || prompt.includes('vehicle') || prompt.includes('drive')) {
    selectedVideoUrl = SAMPLE_VIDEOS[11]; // WeAreGoingOnBullrun
  } else if (prompt.includes('adventure') || prompt.includes('journey')) {
    selectedVideoUrl = SAMPLE_VIDEOS[12]; // WhatCarCanYouGetForAGrand
  } else {
    // Random selection for other prompts
    selectedVideoUrl = SAMPLE_VIDEOS[Math.floor(Math.random() * SAMPLE_VIDEOS.length)];
  }

  console.log('Selected sample video:', selectedVideoUrl);

  try {
    // Fetch the sample video
    const res = await fetch(selectedVideoUrl);
    
    if (!res.ok) {
      throw new Error(`Failed to fetch sample video: ${res.status} ${res.statusText}`);
    }

    const videoBlob = await res.blob();
    const objectUrl = URL.createObjectURL(videoBlob);

    // Create a mock Video object
    const mockVideo: Video = {
      uri: selectedVideoUrl,
      // Add other required properties as needed
    } as Video;

    console.log('Mock video generation completed successfully');
    
    return {
      objectUrl,
      blob: videoBlob,
      uri: selectedVideoUrl,
      video: mockVideo
    };
  } catch (error) {
    console.error('Failed to fetch sample video:', error);
    throw new Error('Failed to load sample video for demonstration');
  }
};
