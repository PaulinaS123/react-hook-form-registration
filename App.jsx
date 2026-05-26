import { useEffect } from "react";
import { useForm } from "react-hook-form";

export default function App() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "",
      terms: false,
    },
  });

  const password = watch("password");
  const watchedValues = watch();

  useEffect(() => {
    const savedData = localStorage.getItem("registrationDraft");

    if (savedData) {
      const parsedData = JSON.parse(savedData);

      Object.keys(parsedData).forEach((key) => {
        setValue(key, parsedData[key]);
      });
    }
  }, [setValue]);

  useEffect(() => {
    localStorage.setItem("registrationDraft", JSON.stringify(watchedValues));
  }, [watchedValues]);

  const onSubmit = async (data) => {
    console.log(data);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    alert("Registration Successful!");

    reset();

    localStorage.removeItem("registrationDraft");
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>
        <h1>User Registration Form</h1>

        <label>Full Name</label>

        <input
          autoFocus
          type="text"
          placeholder="Enter full name"
          {...register("fullName", {
            required: "Full name is required",
            minLength: {
              value: 3,
              message: "Minimum 3 characters required",
            },
          })}
        />

        {errors.fullName && (
          <p style={styles.error}>{errors.fullName.message}</p>
        )}

        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email format",
            },
          })}
        />

        {errors.email && <p style={styles.error}>{errors.email.message}</p>}

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters",
            },
            pattern: {
              value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
              message: "Password must contain uppercase, lowercase, and number",
            },
          })}
        />

        {errors.password && (
          <p style={styles.error}>{errors.password.message}</p>
        )}

        <label>Confirm Password</label>

        <input
          type="password"
          placeholder="Confirm password"
          {...register("confirmPassword", {
            required: "Please confirm your password",
            validate: (value) => value === password || "Passwords do not match",
          })}
        />

        {errors.confirmPassword && (
          <p style={styles.error}>{errors.confirmPassword.message}</p>
        )}

        <label>Role / Account Type</label>

        <select
          {...register("role", {
            required: "Please select a role",
          })}
        >
          <option value="">Select a role...</option>
          <option value="Developer">Developer</option>
          <option value="Designer">Designer</option>
          <option value="Product Manager">Product Manager</option>
        </select>

        {errors.role && <p style={styles.error}>{errors.role.message}</p>}

        <div style={styles.checkboxContainer}>
          <input
            type="checkbox"
            {...register("terms", {
              required: "You must accept the Terms & Conditions",
            })}
          />

          <label>I accept the Terms & Conditions</label>
        </div>

        {errors.terms && <p style={styles.error}>{errors.terms.message}</p>}

        <button
          type="submit"
          disabled={!isValid || isSubmitting}
          style={styles.button}
        >
          {isSubmitting ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f4f4f4",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    width: "400px",
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "10px",
  },

  error: {
    color: "red",
    fontSize: "14px",
    margin: 0,
  },

  button: {
    padding: "10px",
    cursor: "pointer",
  },

  checkboxContainer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
};
