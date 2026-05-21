import Button from '../../ui/Button'
import Form from '../../ui/Form'
import FormRow from '../../ui/FormRow'
import Input from '../../ui/Input'
import { useForm } from 'react-hook-form'
import { SignupFormValues } from '../../utils/types.ts'
import { EMAIL_REGEX } from '../../utils/constants.ts'
import { useSignUp } from './hooks/useSignUp.ts'
import SpinnerMini from '../../ui/SpinnerMini.tsx'

function SignupForm() {
    const { signUp, isSigningUp } = useSignUp()
    const { register, formState, getValues, handleSubmit, reset } =
        useForm<SignupFormValues>()
    const { errors } = formState

    const onSubmit = (data: SignupFormValues) => {
        signUp(data, {
            onSettled: () => {
                reset()
            },
        })
    }

    return (
        <Form onSubmit={handleSubmit(onSubmit)}>
            <FormRow label="Full name" error={errors?.fullName?.message}>
                <Input
                    type="text"
                    disabled={isSigningUp}
                    id="fullName"
                    {...register('fullName', {
                        required: 'This field is required',
                    })}
                />
            </FormRow>

            <FormRow label="Email address" error={errors?.email?.message}>
                <Input
                    type="email"
                    disabled={isSigningUp}
                    id="email"
                    {...register('email', {
                        required: 'This field is required',
                        pattern: {
                            value: EMAIL_REGEX,
                            message: 'Please provide a valid email',
                        },
                    })}
                />
            </FormRow>

            <FormRow
                label="Password (min 8 characters)"
                error={errors?.password?.message}
            >
                <Input
                    type="password"
                    disabled={isSigningUp}
                    id="password"
                    {...register('password', {
                        required: 'This field is required',
                        minLength: { value: 6, message: 'Min 6 characters' },
                    })}
                />
            </FormRow>

            <FormRow
                label="Repeat password"
                error={errors?.passwordConfirm?.message}
            >
                <Input
                    type="password"
                    disabled={isSigningUp}
                    id="passwordConfirm"
                    {...register('passwordConfirm', {
                        required: 'This field is required',
                        validate: (value) =>
                            value === getValues().password ||
                            'Passwords needs to match',
                    })}
                />
            </FormRow>

            <FormRow>
                {/* type is an HTML attribute! */}
                <Button
                    variation="secondary"
                    type="reset"
                    disabled={isSigningUp}
                >
                    Cancel
                </Button>
                {!isSigningUp ? (
                    <Button>Create new user</Button>
                ) : (
                    <SpinnerMini />
                )}
            </FormRow>
        </Form>
    )
}

export default SignupForm
