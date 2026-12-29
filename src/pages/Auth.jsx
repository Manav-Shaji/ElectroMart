import { useState } from "react";
import { Formik } from "formik";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import AppNavbar from "../components/Navbar";
import {
  loginSchema,
  registrationSchema,
} from "../validation/authSchema";
import {
  DEMO_ADMIN_EMAIL,
  userLogin,
  userRegister,
} from "../redux/userSlice.js";

// Each login/register field uses the same Formik state and error display.
function AuthField({ form, id, name, label, type, autoComplete, placeholder }) {
  const showError = form.touched[name] && form.errors[name];
  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={form.values[name]}
        onChange={form.handleChange}
        onBlur={form.handleBlur}
      />
      {showError && <p className="auth-message">{form.errors[name]}</p>}
    </div>
  );
}

function Auth({ cartCount }) {
  const location = useLocation();
  const [mode, setMode] = useState(
    location.pathname === "/register" ? "register" : "login",
  );
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const users = useSelector((state) => state.user.users);

  if (user) {
    return <Navigate to="/profile" replace />;
  }

  const switchMode = (nextMode) => {
    setMode(nextMode);
    navigate(nextMode === "register" ? "/register" : "/login", {
      state: location.state,
    });
  };

  function registerAccount(values, email) {
    if (users.some((account) => account.email === email)) {
      toast.error("An account already exists with this email.");
      return;
    }

    const profile = {
      name: values.name.trim(),
      email,
      phone: "",
      location: "",
      role: email === DEMO_ADMIN_EMAIL ? "admin" : "user",
    };

    dispatch(userRegister({ ...profile, password: values.password }));
    dispatch(userLogin(profile));
    toast.success("Registration successful.");
    navigate(location.state?.from || "/profile");
  }

  function loginAccount(values, email) {
    const account = users.find(
      (item) => item.email === email && item.password === values.password,
    );
    if (!account) {
      toast.error("Email or password is incorrect.");
      return;
    }

    if (String(account.status).toLowerCase() === "inactive") {
      toast.error("Your account is inactive. Contact an administrator.");
      return;
    }

    // Keep the password in the registered account, not the logged-in profile.
    const profile = {
      name: account.name,
      email: account.email,
      phone: account.phone || "",
      location: account.location || "",
      role: account.role || "user",
    };
    dispatch(userLogin(profile));
    toast.success("Login successful.");
    navigate(location.state?.from || "/");
  }

  function handleSubmit(values) {
    const email = values.email.trim().toLowerCase();
    if (mode === "register") {
      registerAccount(values, email);
    } else {
      loginAccount(values, email);
    }
  }

  const initialValues =
    mode === "register"
      ? {
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        }
      : {
          email: "",
          password: "",
        };
  const validationSchema =
    mode === "register" ? registrationSchema : loginSchema;

  return (
    <>
      <AppNavbar cartCount={cartCount} />
      <main className="auth-page">
        <section
          className="auth-card"
          aria-label={mode === "login" ? "Login" : "Create account"}>
          <div className="auth-card__visual">
            <div>
              <span className="eyebrow">ElectroMart members</span>
              <h1>Better tech, all in one place.</h1>
              <p>
                Save your details, review your collection, and make every
                visit feel a little more personal.
              </p>
            </div>
            <div className="auth-benefit">
              <span aria-hidden="true">EM</span>
              <div>
                <strong>Member account</strong>
                <small>Fast access to your profile</small>
              </div>
            </div>
          </div>

          <div className="auth-card__form">
            <div className="auth-tabs" role="tablist" aria-label="Account options">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "login"}
                className={mode === "login" ? "active" : ""}
                onClick={() => switchMode("login")}>
                Login
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "register"}
                className={mode === "register" ? "active" : ""}
                onClick={() => switchMode("register")}>
                Register
              </button>
            </div>

            <header className="auth-heading">
              <span>{mode === "login" ? "Welcome back" : "Join ElectroMart"}</span>
              <h2>
                {mode === "login"
                  ? "Sign in to your account"
                  : "Create your account"}
              </h2>
            </header>

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
              enableReinitialize>
              {(form) => (
                <form onSubmit={form.handleSubmit} noValidate>
                  {mode === "register" && (
                    <AuthField
                      form={form}
                      id="auth-name"
                      name="name"
                      label="Full name"
                      type="text"
                      autoComplete="name"
                      placeholder="Alex Morgan"
                    />
                  )}
                  <AuthField
                    form={form}
                    id="auth-email"
                    name="email"
                    label="Email address"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                  <AuthField
                    form={form}
                    id="auth-password"
                    name="password"
                    label="Password"
                    type="password"
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    placeholder="At least 6 characters"
                  />
                  {mode === "register" && (
                    <AuthField
                      form={form}
                      id="auth-confirm-password"
                      name="confirmPassword"
                      label="Confirm password"
                      type="password"
                      autoComplete="new-password"
                      placeholder="Repeat your password"
                    />
                  )}
                  <button type="submit" className="button-primary auth-submit">
                    {mode === "login" ? "Login" : "Create account"}
                  </button>
                </form>
              )}
            </Formik>

            <p className="small text-muted mt-3 mb-0">
              Demo only: account details and passwords are stored in this
              browser and are not secure authentication. The local demo
              administrator account uses {DEMO_ADMIN_EMAIL}.
            </p>
            <p className="auth-switch">
              {mode === "login"
                ? "New to ElectroMart?"
                : "Already have an account?"}
              <button
                type="button"
                onClick={() =>
                  switchMode(mode === "login" ? "register" : "login")
                }>
                {mode === "login" ? "Create an account" : "Sign in"}
              </button>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

export default Auth;
