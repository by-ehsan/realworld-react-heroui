import { ArticleServices } from '@/api/services/articleServices'
import type { ICreateArticleData } from '@/api/services/articleServices/types'
import { Card, toast, Typography } from '@heroui/react'
import { useState, type SubmitEvent } from 'react'
import Markdown from 'react-markdown'
import { useNavigate } from 'react-router-dom'
import { ArticleEditForm } from './components/ArticleEditForm'
import type { EditorErrors, EditorField, EditorFormValues } from './types'

const initialValues: EditorFormValues = {
  title: '',
  description: '',
  body: '',
  tagList: [],
}

export const EditorPage: React.FC = () => {
  const navigate = useNavigate()
  const [values, setValues] = useState<EditorFormValues>(initialValues)
  const [errors, setErrors] = useState<EditorErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [tagInput, setTagInput] = useState('')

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
      const response = await ArticleServices.CREATE_ARTICLE({ article: articleData })
      toast.success('Your article was published successfully.')
      navigate(`/articles/${response.data.article.slug}`)
    } catch (error) {
      toast.danger(error instanceof Error ? error.message : 'Unable to publish your article.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="container mx-auto mt-12 max-w-6xl px-4 pb-16">
      <div className="mb-8 max-w-2xl">
        <Typography.Heading level={1} className="text-3xl font-bold sm:text-4xl">
          Write your next story
        </Typography.Heading>
        <Typography.Paragraph color="muted" className="mt-2">
          Turn an idea into something worth sharing with the RealWorld community.
        </Typography.Paragraph>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)]">
        <Card>
          <Card.Header>
            <Card.Title>Article details</Card.Title>
            <Card.Description>Keep the introduction clear and the story yours.</Card.Description>
          </Card.Header>

          <ArticleEditForm
            values={values}
            errors={errors}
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
