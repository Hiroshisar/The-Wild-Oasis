import { StorageError } from '@supabase/storage-js'
import { CabinType, Tables, TablesInsert } from '../utils/types'
import supabase, { supabaseUrl } from './supabase'
import { PostgrestError } from '@supabase/supabase-js'

type Cabin = Tables<'cabins'>
type CabinInsert = TablesInsert<'cabins'>

// Get a list of cabins
export async function getCabins(): Promise<Cabin[]> {
    const { data, error } = await supabase.from('cabins').select('*')

    if (error) {
        handleErrors(error, 'Cabins could not be loaded')
    }

    return data ?? []
}

// Add a cabin
export async function insertCabin(newCabin: CabinInsert): Promise<Cabin> {
    const { imagePath, imageName } = generateImagePath(newCabin)

    const { data, error } = await supabase
        .from('cabins')
        .insert([{ ...newCabin, image: imagePath }])
        .select()
        .single()

    if (error) {
        handleErrors(error, 'Cabin could not be created')
    }

    if (!data) throw new Error('Cabin could not be created')
    if (imageName) await uploadImage(imageName, newCabin, data.id)

    return data
}

// Edit a cabin
export async function updateCabin(newCabin: CabinType): Promise<Cabin> {
    const { id: cabinToUpdateId } = newCabin
    const { imagePath, imageName } = generateImagePath(newCabin)

    const { data, error } = await supabase
        .from('cabins')
        .update({
            ...newCabin,
            image: imagePath,
        })
        .eq('id', cabinToUpdateId)
        .select()
        .single()

    if (error) handleErrors(error, 'Cabin could not be updated')
    if (!data) throw new Error('Cabin could not be updated')
    if (imageName) await uploadImage(imageName, newCabin, cabinToUpdateId, true)

    return data
}

// Remove a cabin
export async function deleteCabin(id: number) {
    const { error } = await supabase.from('cabins').delete().eq('id', id)

    if (error) handleErrors(error, 'Cabin could not be deleted')
}

// Upload an image to database
async function uploadImage(
    imageName: string,
    cabin: CabinInsert,
    id: number,
    isUpdating = false
) {
    const { error } = await supabase.storage
        .from('cabin-images')
        .upload(imageName, cabin.image ?? '')

    if (error) {
        if (!isUpdating) await supabase.from('cabins').delete().eq('id', id)
        handleErrors(
            error,
            'Cabin image could not be uploaded and the cabin was not created'
        )
    }
}

// Errors handling
function handleErrors(
    error: Error | PostgrestError | StorageError,
    text: string
) {
    console.log('Error message:', error.message)
    throw new Error(text)
}

// Generate the path and the image name for upload in insert and update
function generateImagePath(newCabin: Cabin | CabinInsert): {
    imagePath: string
    imageName: string
} {
    const hasImagePath = newCabin.image?.startsWith?.(supabaseUrl)

    const imageName = hasImagePath
        ? ''
        : // @ts-expect-error tranquillo che esiste
          `${Math.random()}-${newCabin.image.name}`.replace('/', '')
    const imagePath = hasImagePath
        ? newCabin.image
        : `${supabaseUrl}/storage/v1/object/public/cabin-images/${imageName}`
    // @ts-expect-error tranquillo che esiste
    return { imagePath, imageName }
}
