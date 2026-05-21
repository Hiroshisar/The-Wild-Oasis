import { FormEvent, useState } from 'react'

import Button from '../../ui/Button'
import FileInput from '../../ui/FileInput'
import Form from '../../ui/Form'
import FormRow from '../../ui/FormRow'
import Input from '../../ui/Input'
import { useUser } from './hooks/useUser.ts'
import { UserType } from '../../utils/types.ts'
import { useUpdateUser } from './hooks/useUpdateUser.ts'
import SpinnerMini from '../../ui/SpinnerMini.tsx'

function UpdateUserDataForm() {
    // We don't need the loading state, and can immediately use the user data, because we know that it has already been loaded at this point
    const { user } = useUser()
    const { updateUser, isUpdatingUser } = useUpdateUser()

    const {
        email,
        user_metadata: { fullName: currentFullName },
    } = user ?? ({} as UserType)

    const nameBackup = currentFullName
    const [fullName, setFullName] = useState(currentFullName)
    const [avatar, setAvatar] = useState<File | undefined>(undefined)

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()

        if (!fullName) return

        updateUser(
            { fullName, avatar },
            {
                onSuccess: () => {
                    setAvatar(undefined)
                },
            }
        )
    }

    const handleCancel = () => {
        setFullName(nameBackup)
        setAvatar(undefined)
    }

    return (
        <Form onSubmit={handleSubmit}>
            <FormRow label="Email address">
                <Input value={email} disabled />
            </FormRow>
            <FormRow label="Full name">
                <Input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    id="fullName"
                    disabled={isUpdatingUser}
                />
            </FormRow>
            <FormRow label="Avatar image">
                <FileInput
                    id="avatar"
                    accept="image/*"
                    onChange={(e) =>
                        setAvatar(e.target.files?.[0] ?? undefined)
                    }
                    disabled={isUpdatingUser}
                />
            </FormRow>
            <FormRow>
                <Button
                    type="reset"
                    variation="secondary"
                    disabled={isUpdatingUser}
                    onClick={handleCancel}
                >
                    Cancel
                </Button>
                {!isUpdatingUser ? (
                    <Button disabled={isUpdatingUser}>Update account</Button>
                ) : (
                    <SpinnerMini />
                )}
            </FormRow>
        </Form>
    )
}

export default UpdateUserDataForm
