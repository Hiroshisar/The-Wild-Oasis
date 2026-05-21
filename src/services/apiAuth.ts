import supabase, { supabaseUrl } from './supabase'
import { SignUpDataType, UpdateUserType } from '../utils/types.ts'

export async function signUp({ fullName, email, password }: SignUpDataType) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password: password ?? '',
        options: {
            data: {
                fullName,
                avatar: '',
            },
        },
    })
    if (error) throw new Error(error.message)
    return data
}

export async function login({
    email,
    password,
}: {
    email: string
    password: string
}) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (error) throw new Error(error.message)
    return data
}

export async function getCurrentUser() {
    const { data: session } = await supabase.auth.getSession()

    if (!session.session) return null

    const { data, error } = await supabase.auth.getUser()

    if (error) throw new Error(error.message)
    return data.user
}

export async function logout() {
    const { error } = await supabase.auth.signOut()

    if (error) throw new Error(error.message)
}

export async function updateUser(userData: UpdateUserType) {
    const { fullName, password, avatar } = userData
    let updateData

    if (password) updateData = { password }
    if (fullName) updateData = { data: { fullName } }

    const { data: firstUpdate, error: updateUserError } =
        await supabase.auth.updateUser(updateData ?? {})

    if (updateUserError) throw new Error(updateUserError.message)
    if (!avatar) return firstUpdate

    const fileName = `avatar-${firstUpdate.user.id}-${Math.random()}`

    const { error: storageError } = await supabase.storage
        .from('avatars')
        .upload(fileName, avatar)

    if (storageError) throw new Error(storageError.message)

    const { data: secondUpdate, error: updateUserAvatarError } =
        await supabase.auth.updateUser({
            data: {
                avatar: `${supabaseUrl}/storage/v1/object/public/avatars/${fileName}`,
            },
        })

    if (updateUserAvatarError) throw new Error(updateUserAvatarError.message)
    return secondUpdate
}
