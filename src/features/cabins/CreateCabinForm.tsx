import { FieldValues, useForm } from 'react-hook-form'
import Button from '../../ui/Button'
import FileInput from '../../ui/FileInput'
import Form from '../../ui/Form'
import FormRow from '../../ui/FormRow'
import Input from '../../ui/Input'
import Textarea from '../../ui/Textarea'
import { CabinType, Tables } from '../../utils/types'
import { useInsertCabin } from './hooks/useInsertCabin'
import { useUpdateCabin } from './hooks/useUpdateCabin'

type Cabin = Tables<'cabins'>

function CreateCabinForm({
    cabinToEdit,
    onCloseModal,
}: {
    cabinToEdit?: Cabin
    onCloseModal?: () => void
}) {
    const { id: editId, ...editValues } = cabinToEdit ?? {}

    const { isInserting, insertCabin } = useInsertCabin()
    const { isEditing, updateCabin } = useUpdateCabin()

    const isWorking = isInserting || isEditing

    const isEditSession = Boolean(editId)
    const { register, handleSubmit, reset, getValues, formState } =
        useForm<Cabin>({
            defaultValues: isEditSession ? editValues : {},
        })

    const { errors } = formState

    const onSubmit = (data: FieldValues) => {
        const image =
            typeof data?.image === 'string' ? data.image : (data.image[0] ?? '')
        const updateData = { ...data, id: editId, image: image }
        if (isEditSession)
            updateCabin(updateData as CabinType, {
                onSuccess: () => {
                    reset()
                    onCloseModal?.()
                },
            })
        else
            insertCabin(
                {
                    ...data,
                    image: image,
                },
                {
                    onSuccess: () => {
                        reset()
                        onCloseModal?.()
                    },
                }
            )
    }

    const onError = (errors: FieldValues) => {
        console.log(errors?.name.message ?? 'errore')
    }

    return (
        <Form
            onSubmit={handleSubmit(onSubmit, onError)}
            type={onCloseModal ? 'modal' : 'regular'}
        >
            <FormRow label="Cabin name" error={errors?.name?.message}>
                <Input
                    type="text"
                    id="name"
                    disabled={isWorking}
                    {...register('name', {
                        required: 'This field si required',
                    })}
                />
            </FormRow>
            <FormRow
                label="Maximum capacity"
                error={errors?.maxCapacity?.message}
            >
                <Input
                    type="number"
                    id="maxCapacity"
                    disabled={isWorking}
                    {...register('maxCapacity', {
                        required: 'This field si required',
                        min: {
                            value: 1,
                            message: 'Capacity should be at least 1',
                        },
                    })}
                />
            </FormRow>

            <FormRow label="Price" error={errors?.regularPrice?.message}>
                <Input
                    type="number"
                    id="regularPrice"
                    disabled={isWorking}
                    {...register('regularPrice', {
                        required: 'This field si required',
                    })}
                />
            </FormRow>

            <FormRow label="Discount" error={errors?.discount?.message}>
                <Input
                    type="number"
                    id="discount"
                    defaultValue={0}
                    disabled={isWorking}
                    {...register('discount', {
                        required: 'This field si required',
                        validate: (value) =>
                            (value ?? 0) <= Number(getValues().regularPrice) ||
                            "Discount can't be greater than the price.",
                    })}
                />
            </FormRow>

            <FormRow label="Description" error={errors?.description?.message}>
                <Textarea
                    id="description"
                    defaultValue=""
                    disabled={isWorking}
                    {...register('description', {
                        required: 'This field si required',
                    })}
                />
            </FormRow>

            <FormRow label="Cabin photo">
                <FileInput
                    id="image"
                    accept="image/*"
                    {...register('image', {
                        required: isEditSession
                            ? false
                            : 'This field si required',
                    })}
                />
            </FormRow>

            <FormRow label="" error="">
                <Button
                    variation="secondary"
                    size="medium"
                    type="reset"
                    disabled={isWorking}
                >
                    Clear
                </Button>
                <Button variation="primary" size="medium" disabled={isWorking}>
                    {isEditSession ? 'Edit cabin' : 'Create new cabin'}
                </Button>
            </FormRow>
        </Form>
    )
}

export default CreateCabinForm
