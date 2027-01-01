import React, { useRef, useState, type ReactNode } from "react";
import { z } from "zod";

const userSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  email: z.string().email({ message: "Invalid email address" }),
  age: z.number().min(1, { message: "Age must be greater than 0" }),
});

type AddUserProps = {
  handleAddUser: (name: string, email: string, age: number) => void;
};

const AddUser = ({ handleAddUser }: AddUserProps) => {
  const name = useRef<HTMLInputElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const age = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<ReactNode>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nameValue = name.current!.value;
    const emailValue = email.current!.value;
    const ageValue = Number(age.current!.value);

    const validationResult = userSchema.safeParse({
      name: nameValue,
      email: emailValue,
      age: ageValue,
    });

    if (validationResult.success) {
      setError(null);
      e.currentTarget.reset();
      handleAddUser(nameValue, emailValue, ageValue);
    } else {
      console.log(validationResult.error.issues);
      // let errorMessage = validationResult.error.issues
      //   .map((issue) => issue.message)
      //   .join(", ");

      const errorMessage = validationResult.error.issues.map((issue)=> (
        <div key={String(issue.path[0])}>
         {String(issue.path[0])} : {issue.message} 
        </div>
      ))


      setError(errorMessage);
    }
  };

  return (
    <form className="addTodo" onSubmit={handleSubmit}>
      <input type="text" name="name" placeholder="姓名" ref={name} />
      <input type="email" name="email" placeholder="信箱" ref={email} />
      <input type="number" name="age" placeholder="年齡" ref={age} />
      <button>新增使用者</button>
      {error && <div className="error">{error}</div>}
    </form>
  );
};

export default AddUser;
