import {
  Button,
  Card,
  Chip,
  Description,
  FieldError,
  Input,
  Label,
  TextArea,
  TextField,
  Typography,
} from '@heroui/react'
import { Plus, X } from 'lucide-react'
import type { ArticleEditFormProps } from '../../types'

export const ArticleEditForm: React.FC<ArticleEditFormProps> = ({
  values,
  errors,
  isEditing,
  isSubmitting,
  tagInput,
  onFieldChange,
  onTagInputChange,
  onAddTag,
  onRemoveTag,
  onSubmit,
  onCancel,
}) => {
  return (
    <form onSubmit={onSubmit}>
      <Card.Content className="flex flex-col gap-5">
        <TextField
          name="title"
          value={values.title}
          onChange={(value) => onFieldChange('title', value)}
          isRequired
          isInvalid={Boolean(errors.title)}
          className="w-full gap-2"
        >
          <Label>Title</Label>
          <Input variant="secondary" placeholder="The idea that changed my perspective" />
          {errors.title ? <FieldError>{errors.title}</FieldError> : null}
        </TextField>

        <TextField
          name="description"
          value={values.description}
          onChange={(value) => onFieldChange('description', value)}
          isRequired
          isInvalid={Boolean(errors.description)}
          className="w-full gap-2"
        >
          <Label>Description</Label>
          <Input variant="secondary" placeholder="A short introduction to your article" />
          {errors.description ? <FieldError>{errors.description}</FieldError> : null}
        </TextField>

        <TextField
          name="body"
          value={values.body}
          onChange={(value) => onFieldChange('body', value)}
          isRequired
          isInvalid={Boolean(errors.body)}
          className="w-full gap-2"
        >
          <Label>Story body</Label>
          <TextArea
            variant="secondary"
            rows={14}
            placeholder="Start writing... Markdown is supported."
          />
          {errors.body ? (
            <FieldError>{errors.body}</FieldError>
          ) : (
            <Description>Use Markdown for headings, links, lists, and emphasis.</Description>
          )}
        </TextField>

        <div className="flex flex-col gap-2">
          <Label htmlFor="article-tag-input">Tags</Label>
          <div className="flex gap-2">
            <Input
              id="article-tag-input"
              aria-label="Article tag"
              value={tagInput}
              onChange={(event) => onTagInputChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  onAddTag()
                }
              }}
              variant="secondary"
              placeholder="e.g. react"
              className="min-w-0 flex-1"
            />
            <Button type="button" variant="ghost" onPress={onAddTag}>
              <Plus className="size-4" />
              Add Tag
            </Button>
          </div>

          {values.tagList.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-2">
              {values.tagList.map((tag, index) => (
                <Chip key={index + 1}>
                  <Chip.Label>{tag}</Chip.Label>
                  <Button
                    type="button"
                    isIconOnly
                    size="sm"
                    variant="ghost"
                    aria-label={`Remove ${tag} tag`}
                    onPress={() => onRemoveTag(tag)}
                  >
                    <X className="size-3" />
                  </Button>
                </Chip>
              ))}
            </div>
          ) : (
            <Typography type="body-xs" color="muted">
              Add a few keywords to help readers discover your story.
            </Typography>
          )}
        </div>
      </Card.Content>

      <Card.Footer className="mt-5 flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button type="button" variant="tertiary" onPress={onCancel}>
          Cancel
        </Button>
        <Button type="submit" isPending={isSubmitting}>
          {isSubmitting
            ? isEditing
              ? 'Saving...'
              : 'Publishing...'
            : isEditing
              ? 'Save changes'
              : 'Publish article'}
        </Button>
      </Card.Footer>
    </form>
  )
}
