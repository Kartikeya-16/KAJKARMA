import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId } from '../env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // Disabled for ISR and fresh data on Vercel
  token: process.env.SANITY_API_TOKEN, // Optional: for draft content
  perspective: 'published', // Only fetch published content
})
