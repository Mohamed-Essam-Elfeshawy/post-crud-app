import type { ILoginInput, IRegisterInput } from "../interfaces";

export const DataLogin: ILoginInput[] = [
  {
    type: "Email",
    placeholder: "Email",
    name: "email",
    validate: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    },
  },
  {
    type: "password",
    placeholder: "password",
    name: "password",
    validate: {
      required: true,
      minLength: 6,
    },
  },
];
export const DataRegister: IRegisterInput[] = [
  {
    type: "text",
    placeholder: "Name",
    name: "username",
    validate: {
      required: true,
      minLength: 5,
    },
  },
  {
    type: "text",
    placeholder: "Email address",
    name: "email",
    validate: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    },
  },
  {
    type: "text",
    placeholder: "password",
    name: "password",
    validate: {
      required: true,
      minLength: 6,
    },
  },
  {
    type: "text",
    placeholder: "confirm password",
    name: "confirmPassword",
    validate: {
      required: true,
      minLength: 6,
    },
  },
];
