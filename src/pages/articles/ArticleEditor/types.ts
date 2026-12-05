import type { ICreateArticleData } from '@/api/services/articleServices/types'
import type { SubmitEvent } from 'react'

export type EditorFormValues = ICreateArticleData
export type EditorField = keyof EditorFormValues
export type EditorErrors = Partial<Record<EditorField, string>>

export interface ArticleEditFormProps {
  values: EditorFormValues
  errors: EditorErrors
  isEditing: boolean
  isSubmitting: boolean
  tagInput: string
  onFieldChange: <K extends EditorField>(field: K, value: EditorFormValues[K]) => void
  onTagInputChange: (value: string) => void
  onAddTag: () => void
  onRemoveTag: (tag: string) => void
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
  onCancel: () => void
}
