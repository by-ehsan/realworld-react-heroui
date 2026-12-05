import { UserServices } from '@/api/services/userServises'
import type { IUpdateUserData } from '@/api/services/userServises/types'
import { useAuth } from '@/features/auth/useAuth'
import {
  Button,
  Card,
  Input,
  Label,
  Skeleton,
  Spinner,
  TextArea,
  TextField,
  toast,
  Typography,
} from '@heroui/react'
import { LogOut } from 'lucide-react'
import { useCallback, useEffect, useState, type SubmitEvent } from 'react'
import { useNavigate } from 'react-router-dom'

interface SettingsFormValues {
  username: string
  email: string
  bio: string
  image: string
  password: string
}

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate()
  const { user, updateUser, logout } = useAuth()
  const [values, setValues] = useState<SettingsFormValues>({
    username: user?.username ?? '',
    email: user?.email ?? '',
    bio: user?.bio ?? '',
    image: user?.image ?? '',
    password: '',
  })
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const fetchCurrentUser = useCallback(async () => {
    try {
      const response = await UserServices.GET_CURRENT_USER()
      const currentUser = response.data.user

      setValues({
        username: currentUser.username,
        email: currentUser.email,
        bio: currentUser.bio ?? '',
        image: currentUser.image ?? '',
        password: '',
      })
    } catch {
      toast.danger('We cannot load your settings right now.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchCurrentUser()
  }, [fetchCurrentUser])

  const updateField = (field: keyof SettingsFormValues, value: string) => {
    setValues((currentValues) => ({ ...currentValues, [field]: value }))
    setSubmitError('')
  }

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const username = values.username.trim()
    const email = values.email.trim().toLowerCase()

    if (!username || !email) {
      setSubmitError('Username and email are required.')
      return
    }

    const userData: IUpdateUserData = {
      username,
      email,
      bio: values.bio.trim() || null,
      image: values.image.trim() || null,
    }

    const password = values.password.trim()
    if (password) {
      userData.password = password
    }

    setIsSubmitting(true)
    setSubmitError('')

    try {
      const response = await UserServices.UPDATE_CURRENT_USER({ user: userData })
      const updatedUser = response.data.user

      updateUser({
        username: updatedUser.username,
        email: updatedUser.email,
        bio: updatedUser.bio,
        image: updatedUser.image,
      })

      setValues({
        username: updatedUser.username,
        email: updatedUser.email,
        bio: updatedUser.bio ?? '',
        image: updatedUser.image ?? '',
        password: '',
      })
      toast.success('Your profile was updated successfully.')
      navigate(-1)
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Unable to update your profile.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <section className="container mx-auto mt-12 max-w-3xl px-4 pb-16">
        <Card className="gap-6 p-6">
          <div className="space-y-3">
            <Skeleton className="h-7 w-48 rounded" />
            <Skeleton className="h-4 w-80 max-w-full rounded" />
          </div>
          <div className="space-y-5">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-12 w-full rounded-lg" />
            ))}
          </div>
        </Card>
      </section>
    )
  }

  return (
    <section className="container mx-auto mt-12 max-w-3xl px-4 pb-16">
      <Card>
        <Card.Header>
          <Card.Title>Account settings</Card.Title>
          <Card.Description>Update your RealWorld profile information.</Card.Description>
        </Card.Header>

        <form onSubmit={handleSubmit}>
          <Card.Content className="flex flex-col gap-5">
            <TextField
              name="username"
              value={values.username}
              onChange={(value) => updateField('username', value)}
              isRequired
              className="w-full gap-2"
            >
              <Label>Username</Label>
              <Input variant="secondary" placeholder="your_username" />
            </TextField>

            <TextField
              name="email"
              type="email"
              value={values.email}
              onChange={(value) => updateField('email', value)}
              isRequired
              className="w-full gap-2"
            >
              <Label>Email</Label>
              <Input variant="secondary" placeholder="you@example.com" />
            </TextField>

            <TextField
              name="bio"
              value={values.bio}
              onChange={(value) => updateField('bio', value)}
              className="w-full gap-2"
            >
              <Label>Bio</Label>
              <TextArea
                variant="secondary"
                rows={4}
                placeholder="Tell the community about yourself..."
              />
            </TextField>

            <TextField
              name="image"
              type="url"
              value={values.image}
              onChange={(value) => updateField('image', value)}
              className="w-full gap-2"
            >
              <Label>Profile image URL</Label>
              <Input variant="secondary" placeholder="https://example.com/avatar.jpg" />
            </TextField>

            <TextField
              name="password"
              type="password"
              value={values.password}
              onChange={(value) => updateField('password', value)}
              className="w-full gap-2"
            >
              <Label>New password</Label>
              <Input variant="secondary" placeholder="Leave empty to keep your password" />
            </TextField>

            {submitError ? (
              <Typography type="body-sm" className="text-danger">
                {submitError}
              </Typography>
            ) : null}
          </Card.Content>

          <Card.Footer className="flex-col-reverse gap-3 mt-5 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="danger-soft"
              onPress={() => {
                logout()
                navigate('/login', { replace: true })
              }}
            >
              <LogOut />
              Log out
            </Button>
            <Button type="button" variant="tertiary" onPress={() => navigate(-1)}>
              Cancel
            </Button>
            <Button type="submit" isPending={isSubmitting}>
              {({ isPending }) => (
                <>
                  {isPending ? <Spinner color="current" size="sm" /> : null}
                  {isPending ? 'Saving...' : 'Save changes'}
                </>
              )}
            </Button>
          </Card.Footer>
        </form>
      </Card>
    </section>
  )
}
