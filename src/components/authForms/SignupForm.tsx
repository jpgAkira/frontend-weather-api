import styles from "./form.module.css";

import Button from "../button";
import Input from "../input";
import Logo from "../logo";

import { useForm, type SubmitHandler } from "react-hook-form";
import type { Signup } from "../../schemas/auth";

import { Pen } from "lucide-react";
import { Link } from "react-router";

const SignupForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
  } = useForm<Signup>();

  const onSubmit: SubmitHandler<Signup> = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <Logo size="large" />

      <Input
        placeholder="Digite seu nome"
        {...register("name")}
        disabled={isLoading}
        type="text"
        error={errors.name}
      />

      <Input
        placeholder="Digite seu e-mail"
        {...register("email")}
        disabled={isLoading}
        type="email"
        error={errors.email}
      />

      <Input
        placeholder="Digite sua senha"
        {...register("password")}
        disabled={isLoading}
        type="password"
        error={errors.password}
      />

      <Input
        placeholder="Digite a confirmação de senha"
        {...register("confirmPassword")}
        disabled={isLoading}
        type="password"
        error={errors.confirmPassword}
      />

      <Button type="submit" disabled={isLoading}>
        Registrar-se <Pen />
      </Button>

      <span>
        Já tem conta? <Link to={"/signin"}>Clique aqui</Link>
      </span>
    </form>
  );
};
export default SignupForm;
