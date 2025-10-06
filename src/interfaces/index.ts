export interface ILoginInput {
  type: string;
  placeholder: string;
  name: "email" | "password";
  validate: {
    required: boolean;
    pattern?: RegExp;
    minLength?: number;
  };
}

export interface IRegisterInput {
  type: string;
  placeholder: string;
  name: "username" | "email" | "password" | "confirmPassword";
  validate: {
    required?: boolean;
    minLength?: number;
    pattern?: RegExp;
  };
}

export interface IUser {
  id: number;
  email: string;
  username: string;
  confirmPassword: string;
}

export interface IAuthResponse {
  accessToken: string;
  user: IUser;
}

export interface IProduct {
  id: number;
  title: string;
  description: string;
  image: string;
  userId?: number;
}

export interface ICreateProduct {
  title: string;
  description: string;
  image: string;
  userId: number;
}
export interface CardPostProps extends IProduct {
  idx: number;
  handleClickOpenEdit: (idx: number) => void;
  handleOpenDelete: (id: number) => void;
}

export interface IError {
  status: number;
  data: unknown;
}
