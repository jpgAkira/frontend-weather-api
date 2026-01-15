import styles from "./form.module.css";

import Button from "../button";
import Input from "../input";
import Logo from "../logo";

import { useForm, type SubmitHandler } from "react-hook-form";
import type { Signin } from "../../schemas/auth";

import { Link } from "react-router";

const SigninForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
  } = useForm<Signin>();

  const onSubmit: SubmitHandler<Signin> = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <Logo size="large" />

      <Input
        placeholder="Digite seu e-mail"
        type="text"
        disabled={isLoading}
        error={errors.email}
        {...register("email")}
      />

      <Input
        placeholder="Digite a sua senha"
        type="password"
        disabled={isLoading}
        error={errors.password}
        {...register("password")}
      />

      <Button type="submit" disabled={isLoading}>
        Entrar
      </Button>

      <span>
        Não tem conta? <Link to={"/signup"}>Clique aqui</Link>
      </span>
    </form>
  );
};
export default SigninForm;
