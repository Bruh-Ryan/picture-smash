export type FormState =
  | {
      error?: string
      fieldErrors?: Record<string, string[]>
      success?: string
      ok?: boolean
    }
  | undefined
