import { z } from 'zod'

export const userSchema = z.object({
  name: z.string().min(3, 'Nome precisa ter no mínimo 3 letras'),
  email: z.string().email('E-mail inválido'),
  role: z.enum(['admin', 'user'], {
    errorMap: () => ({ message: 'Selecione um cargo' }),
  }),
})

export type UserForm = z.infer<typeof userSchema>
