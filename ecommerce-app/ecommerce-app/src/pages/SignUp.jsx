import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useForm, validators } from "../hooks/useForm";
import sideImage from "../assets/images/sideImage.png";

const schema = {
  name: [validators.required("Name")],
  email: [validators.required("Email"), validators.email()],
  password: [validators.required("Password"), validators.password()],
};

export default function SignUp() {
  const { signUp, loading, error } = useAuth();
  const navigate = useNavigate();

  const { values, errors, touched, submitting, submitError, handleChange, handleBlur, handleSubmit } =
    useForm({ name: "", email: "", password: "" }, schema, async (vals) => {
      const ok = await signUp(vals.email, vals.password);
      // Per spec: on successful sign up, show the Login screen.
      if (ok) navigate("/login", { replace: true });
    });

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      <div className="hidden md:block bg-[#cbeef3] rounded">
        <img src={sideImage} alt="" className="w-full h-full object-contain" />
      </div>

      <div className="max-w-md w-full mx-auto md:mx-0">
        <h1 className="text-2xl font-semibold mb-1">Create an account</h1>
        <p className="text-muted text-sm mb-8">Enter your details below</p>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <Field
            label="Name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.name && errors.name}
          />
          <Field
            label="Email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.email && errors.email}
          />
          <Field
            label="Password"
            name="password"
            type="password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.password && errors.password}
          />

          {(submitError || error) && (
            <p className="text-sm text-brand" role="alert">
              {submitError || error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting || loading}
            className="w-full bg-brand text-white rounded py-3 text-sm font-medium disabled:opacity-60"
          >
            {submitting || loading ? "Creating account..." : "Create Account"}
          </button>

          <p className="text-sm text-center text-muted">
            Already have an account?{" "}
            <Link to="/login" className="underline text-ink">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

function Field({ label, error, ...inputProps }) {
  return (
    <label className="block">
      <span className="text-sm text-ink/80">{label}</span>
      <input
        {...inputProps}
        aria-invalid={!!error}
        className={`mt-1 w-full border-b py-2 text-sm outline-none bg-transparent ${
          error ? "border-brand" : "border-black/20 focus:border-ink"
        }`}
      />
      {error && <span className="text-xs text-brand mt-1 block">{error}</span>}
    </label>
  );
}
