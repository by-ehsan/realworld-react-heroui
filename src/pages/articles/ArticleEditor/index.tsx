import { ArticleServices } from '@/api/services/articleServices'
import type { ICreateArticleData } from '@/api/services/articleServices/types'
import { useAuth } from '@/features/auth/useAuth'
import { Card, Spinner, toast, Typography } from '@heroui/react'
import { useEffect, useState, type SubmitEvent } from 'react'
import Markdown from 'react-markdown'
import { useNavigate, useParams } from 'react-router-dom'
import { NotFoundPage } from '@/pages/notFound'
import { ArticleEditForm } from './components/ArticleEditForm'
import type { EditorErrors, EditorField, EditorFormValues } from './types'

function createInitialValues(): EditorFormValues {
  return {
    title: '',
    description: '',
    body: '',
    tagList: [],
  }
}

export const EditorPage: React.FC = () => {
  const navigate = useNavigate()
  const { slug } = useParams()
  const { user } = useAuth()
  const isEditing = Boolean(slug)
  const [values, setValues] = useState<EditorFormValues>(createInitialValues)
  const [errors, setErrors] = useState<EditorErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [tagInput, setTagInput] = useState('')
  const [isLoadingArticle, setIsLoadingArticle] = useState(isEditing)
  const [articleLoadFailed, setArticleLoadFailed] = useState(false)

  useEffect(() => {
    if (!slug) {
      setValues(createInitialValues())
      setErrors({})
      setTagInput('')
      setArticleLoadFailed(false)
      setIsLoadingArticle(false)
      return
    }

    let isActive = true
    setIsLoadingArticle(true)
    setArticleLoadFailed(false)

    const loadArticle = async () => {
      try {
        const response = await ArticleServices.GET_ARTICLES_DETAILS(slug)
        if (!isActive) return

        const article = response.data.article
        if (!user || article.author.username !== user.username) {
          setArticleLoadFailed(true)
          toast.danger('Only the article author can edit this article.')
          navigate(`/articles/${slug}`, { replace: true })
          return
        }

        setValues({
          title: article.title,
          description: article.description,
          body: article.body,
          tagList: [...article.tagList],
        })
        setErrors({})
        setTagInput('')
      } catch {
        if (isActive) {
          setArticleLoadFailed(true)
          toast.danger('We cannot load this article for editing right now.')
        }
      } finally {
        if (isActive) setIsLoadingArticle(false)
      }
    }

    void loadArticle()

    return () => {
      isActive = false
    }
  }, [navigate, slug, user])

  const updateField = <K extends EditorField>(field: K, value: EditorFormValues[K]) => {
    setValues((currentValues) => ({ ...currentValues, [field]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [field]: undefined }))
  }

  const addTag = () => {
    const tag = tagInput.trim().replace(/^#/, '')

    if (
      !tag ||
      values.tagList.some((currentTag) => currentTag.toLowerCase() === tag.toLowerCase())
    ) {
      return
    }

    updateField('tagList', [...values.tagList, tag])
    setTagInput('')
  }

  const removeTag = (tagToRemove: string) => {
    updateField(
      'tagList',
      values.tagList.filter((tag) => tag !== tagToRemove),
    )
  }

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: EditorErrors = {}
    const title = values.title.trim()
    const description = values.description.trim()
    const body = values.body.trim()

    if (!title) nextErrors.title = 'Title is required.'
    if (!description) nextErrors.description = 'Description is required.'
    if (!body) nextErrors.body = 'Article body is required.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const articleData: ICreateArticleData = {
      title,
      description,
      body,
      tagList: values.tagList,
    }

    setIsSubmitting(true)

    try {
      const response =
        isEditing && slug
          ? await ArticleServices.UPDATE_ARTICLE(slug, { article: articleData })
          : await ArticleServices.CREATE_ARTICLE({ article: articleData })
      toast.success(
        isEditing
          ? 'Your article was updated successfully.'
          : 'Your article was published successfully.',
      )
      navigate(`/articles/${response.data.article.slug}`)
    } catch (error) {
      toast.danger(error instanceof Error ? error.message : 'Unable to publish your article.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoadingArticle) {
    return (
      <section className="container mx-auto mt-12 max-w-3xl px-4 pb-16">
        <Card>
          <Card.Content className="flex min-h-48 items-center justify-center gap-3">
            <Spinner />
            <Typography color="muted">Loading article...</Typography>
          </Card.Content>
        </Card>
      </section>
    )
  }

  if (articleLoadFailed) return <NotFoundPage />

  return (
    <section className="container mx-auto mt-12 max-w-6xl px-4 pb-16">
      <div className="mb-8 max-w-2xl">
        <Typography.Heading level={1} className="text-3xl font-bold sm:text-4xl">
          {isEditing ? 'Edit your story' : 'Write your next story'}
        </Typography.Heading>
        <Typography.Paragraph color="muted" className="mt-2">
          {isEditing
            ? 'Refine your article and keep it current for the RealWorld community.'
            : 'Turn an idea into something worth sharing with the RealWorld community.'}
        </Typography.Paragraph>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)]">
        <Card>
          <Card.Header>
            <Card.Title>{isEditing ? 'Edit article' : 'Article details'}</Card.Title>
            <Card.Description>Keep the introduction clear and the story yours.</Card.Description>
          </Card.Header>

          <ArticleEditForm
            values={values}
            errors={errors}
            isEditing={isEditing}
            isSubmitting={isSubmitting}
            tagInput={tagInput}
            onFieldChange={updateField}
            onTagInputChange={setTagInput}
            onAddTag={addTag}
            onRemoveTag={removeTag}
            onSubmit={handleSubmit}
            onCancel={() => navigate(-1)}
          />
        </Card>

        <Card className="h-fit lg:sticky lg:top-24">
          <Card.Header>
            <Card.Title>Live preview</Card.Title>
            <Card.Description>See how your article will read.</Card.Description>
          </Card.Header>
          <Card.Content>
            <div className="mb-6 border-b border-border/70 pb-5">
              <Typography.Heading level={2} className="text-2xl font-bold">
                {values.title || 'Your article title'}
              </Typography.Heading>
              <Typography.Paragraph color="muted" className="mt-2">
                {values.description || 'Your article description will appear here.'}
              </Typography.Paragraph>
            </div>

            <Typography.Prose className="max-w-none">
              {values.body ? (
                <Markdown>{values.body}</Markdown>
              ) : (
                <Typography.Paragraph color="muted">
                  Your Markdown preview will appear here as you write.
                </Typography.Paragraph>
              )}
            </Typography.Prose>
          </Card.Content>
        </Card>
      </div>
    </section>
  )
}
