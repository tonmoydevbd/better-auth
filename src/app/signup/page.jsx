'use client'

import { authClient } from "@/lib/auth-client"

const SignupPage = () => {

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const signupData = Object.fromEntries(formData.entries())
    // console.log(signupData)

    const { data, error } = await authClient.signUp.email({
      name: signupData.name, // required
      email: signupData.email, // required
      password: signupData.password, // required
      callbackURL: "/",
    });
    console.log(data, error)

  }


  return (
    <form action="" onSubmit={handleSubmit}>
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend className="fieldset-legend">Login</legend>

        <label className="label">Name</label>
        <input name="name" type="text" className="input" placeholder="name" />

        <label className="label">Email</label>
        <input name="email" type="email" className="input" placeholder="Email" />

        <label className="label">Password</label>
        <input name="password" type="password" className="input" placeholder="Password" />

        <button className="btn btn-neutral mt-4">Login</button>
      </fieldset>
    </form>
  )
}

export default SignupPage