
import { createClient } from 'contentful'

const client = createClient({
  space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
  accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN
})

export async function getUpcoming() {
  const response = await client.getEntries({
    content_type: 'upcoming',
    order: ['fields.date']
  })

  return response.items.map((item) => ({
    id: item.sys.id,
    title: item.fields.title,
    date: item.fields.date,
    image: item.fields.image?.fields?.file?.url
      ? `https:${item.fields.image.fields.file.url}`
      : null
  }))
}

export async function getAkvaniPicks() {
  const response = await client.getEntries({
    content_type: 'akvaniPicks',
    include: 2
  })

  return response.items.map((item) => {
    const audioId = item.fields.audio?.sys?.id

    const audioAsset = item.fields.audio?.fields?.file
      ? item.fields.audio
      : response.includes?.Asset?.find(
          asset => asset.sys.id === audioId
        )

    const imageAsset = item.fields.image?.fields
      ? item.fields.image
      : response.includes?.Asset?.find(
          asset => asset.sys.id === item.fields.image?.sys?.id
        )

    return {
      id: item.sys.id,
      title: item.fields.title,
      date: item.fields.date,

      audio: audioAsset?.fields?.file?.url
        ? `https:${audioAsset.fields.file.url}`
        : null,

      audioTitle: audioAsset?.fields?.title || 'Untitled audio',
      audioDescription: audioAsset?.fields?.description || '',

      image: imageAsset?.fields?.file?.url
        ? `https:${imageAsset.fields.file.url}`
        : null
    }
  })
}


// Get image URLs AND asset titles from Contentful
function getImageAssets(images, includedAssets = []) {
  return images?.map(image => {
    const imageAsset = image?.fields?.file
      ? image
      : includedAssets.find(
          asset => asset.sys.id === image?.sys?.id
        )

    const file = imageAsset?.fields?.file

    return {
      id: imageAsset?.sys?.id || image?.sys?.id,
      title: imageAsset?.fields?.title || '',
      url: file?.url
        ? `https:${file.url}`
        : null
    }
  }).filter(image => image.url) || []
}


export async function getPast() {
  const response = await client.getEntries({
    content_type: 'past',
    include: 2
  })

  return response.items.map(entry => ({
    id: entry.sys.id,
    title: entry.fields.title,
    date: entry.fields.date,

    images: getImageAssets(
      entry.fields.images,
      response.includes?.Asset || []
    ),

    audios: entry.fields.audios?.map(audio => {
      const audioAsset = audio.fields?.file
        ? audio
        : response.includes?.Asset?.find(
            asset => asset.sys.id === audio.sys.id
          )

      return {
        title: audioAsset?.fields?.title || 'Untitled audio',
        description: audioAsset?.fields?.description || '',
        url: audioAsset?.fields?.file?.url
          ? `https:${audioAsset.fields.file.url}`
          : null
      }
    }).filter(audio => audio.url) || [],

    description: entry.fields.description
  }))
}


export async function getPastById(id) {
  const response = await client.getEntries({
    content_type: 'past',
    'sys.id': id,
    include: 2
  })

  const entry = response.items[0]

  if (!entry) return null

  return {
    id: entry.sys.id,
    title: entry.fields.title,
    date: entry.fields.date,

    images: getImageAssets(
      entry.fields.images,
      response.includes?.Asset || []
    ),

    audios: entry.fields.audios?.map(audio => {
      const audioAsset = audio.fields?.file
        ? audio
        : response.includes?.Asset?.find(
            asset => asset.sys.id === audio.sys.id
          )

      return {
        title: audioAsset?.fields?.title || 'Untitled audio',
        description: audioAsset?.fields?.description || '',
        url: audioAsset?.fields?.file?.url
          ? `https:${audioAsset.fields.file.url}`
          : null
      }
    }).filter(audio => audio.url) || [],

    paragraph: entry.fields.paragraph,
    description: entry.fields.description
  }
}


export async function getArtists() {
  const response = await client.getEntries({
    content_type: 'artists'
  })

  return response.items.map((item) => ({
    id: item.sys.id,
    artistName: item.fields.artistName,
    stageName: item.fields.stageName || null,
    fieldOfWork: item.fields.fieldOfWork,
    image: item.fields.image?.fields?.file?.url
      ? `https:${item.fields.image.fields.file.url}`
      : null,
    instagram: item.fields.instagram || null,
    facebook: item.fields.facebook || null,
    behance: item.fields.behance || null,
    soundcloud: item.fields.soundcloud || null,
    bandcamp: item.fields.bandcamp || null,
    url: item.fields.url || null,
    linktree: item.fields.linktree || null
  }))
}


export async function getArtistById(id) {
  const item = await client.getEntry(id)

  return {
    id: item.sys.id,
    artistName: item.fields.artistName,
    fieldOfWork: item.fields.fieldOfWork,
    bio: item.fields.bio,
    image: item.fields.image?.fields?.file?.url
      ? `https:${item.fields.image.fields.file.url}`
      : null,
      stageName: item.fields.stageName || null,
    instagram: item.fields.instagram || null,
    facebook: item.fields.facebook || null,
    behance: item.fields.behance || null,
    soundcloud: item.fields.soundcloud || null,
    bandcamp: item.fields.bandcamp || null,
    url: item.fields.url || null,
    linktree: item.fields.linktree || null

  }
}


export async function getAkvaniPickById(id) {
  const entry = await client.getEntry(id)

  return {
    id: entry.sys.id,
    title: entry.fields.title,
    date: entry.fields.date,

    image: entry.fields.image?.fields?.file?.url
      ? `https:${entry.fields.image.fields.file.url}`
      : null,

    audio: entry.fields.audio?.fields?.file?.url
      ? `https:${entry.fields.audio.fields.file.url}`
      : null,

    paragraph: entry.fields.paragraph
  }
}


export async function getAbout() {
  const response = await client.getEntries({
    content_type: 'about',
    include: 2
  })

  return response.items.map((item) => ({
    id: item.sys.id,

    images: item.fields.images?.map((image) => ({
      id: image.sys.id,
      url: image.fields.file?.url
        ? `https:${image.fields.file.url}`
        : null
    })) || [],

    description: item.fields.description
  }))
}


export default client
