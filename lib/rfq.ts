export type RfqState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  /** Talep iletilemedi; form, e-posta ile gönderme seçeneği gösterir */
  failed?: boolean
  errors?: Partial<Record<'name' | 'company' | 'email' | 'phone' | 'product' | 'message' | 'file', string>>
}
