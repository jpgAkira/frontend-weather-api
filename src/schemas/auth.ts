import * as z from "zod";

const hasUppercase = /[A-Z]/;
const hasLowercase = /[a-z]/;
const hasNumber = /\d/;
const hasSymbol = /[^A-Za-z0-9_]/;
const doesNotStartWithDotOrNewline = /^[^.\n]/;

export const SignupSchema = z
  .object({
    name: z
      .string({ error: "Informe um nome." })
      .min(3, { error: "Mínimo de 3 caracteres." })
      .max(3, { error: "Máximo de 3 caracteres." }),
    email: z.email({ error: "Informe um email válido." }),
    password: z
      .string({ error: "Informe uma senha." })
      .min(5, { error: "Mínimo 5 caracteres." }),
    confirmPassword: z.string({ error: "Informe a confirmação de senha." }),
  })
  .superRefine((data, ctx) => {
    if (!hasUppercase.test(data.password)) {
      ctx.addIssue({
        path: ["password"],
        message: `A senha deve conter pelo menos 1 letra maiúscula.`,
        code: "custom",
      });
    }
    if (!hasLowercase.test(data.password)) {
      ctx.addIssue({
        path: ["password"],
        message: `A senha deve conter pelo menos 1 letra minúscula.`,
        code: "custom",
      });
    }
    if (!hasNumber.test(data.password)) {
      ctx.addIssue({
        path: ["password"],
        message: `A senha deve conter pelo menos 1 número.`,
        code: "custom",
      });
    }
    if (!hasSymbol.test(data.password)) {
      ctx.addIssue({
        path: ["password"],
        message: `A senha deve conter pelo menos 1 caracter especial.`,
        code: "custom",
      });
    }

    if (!doesNotStartWithDotOrNewline.test(data.password)) {
      ctx.addIssue({
        path: ["password"],
        message: `A senha não pode começar com ponto.`,
        code: "custom",
      });
    }

    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        path: ["confirmPassword"],
        message: "As senhas não coincidem.",
        code: "custom",
      });
    }
  });

export type Signup = z.infer<typeof SignupSchema>;

export const SigninSchema = z.object({
  email: z.email({ error: "Informe um email válido." }),
  password: z.string({ error: "Informe uma senha." }),
});

export type Signin = z.infer<typeof SigninSchema>;
